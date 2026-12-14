import crypto from "node:crypto";
import { Op } from "sequelize";
import { User } from "../auth/user.model.js";
import { Role } from "../rbac/role.model.js";
import { RoleUser } from "../rbac/role-user.model.js";
import { AuthToken } from "../auth-tokens/auth-token.model.js";
import { AuditLog } from "../audit-logs/audit-log.model.js";
import { sequelize } from "../../config/database.js";

const publicUser = (user: User) => {
  const value = user.toJSON() as Record<string, any>;
  delete value.passwordHash;
  delete value.failedLoginAttempts;
  delete value.lockedUntil;
  return value;
};

async function sendInvitation(email: string, url: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  if (!apiKey || !from) {
    if (process.env.NODE_ENV === "production") throw new Error("MAIL_NOT_CONFIGURED");
    console.info(`[DEV] Enlace de activación para ${email}: ${url}`);
    return;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from, to: [email], subject: "Activa tu cuenta de PRISMA FP Canarias",
      html: `<p>Se ha creado una cuenta para ti en PRISMA FP Canarias.</p><p><a href="${url}">Activa tu cuenta y completa tus datos</a></p><p>El enlace caduca en 24 horas.</p>`
    })
  });
  if (!response.ok) throw new Error("EMAIL_SEND_FAILED");
}

export class UserService {
  static async findAll() {
    const users = await User.findAll({
      attributes: { exclude: ["passwordHash", "failedLoginAttempts", "lockedUntil"] },
      include: [{ model: Role, as: "roles", through: { attributes: [] } }],
      order: [["id", "ASC"]]
    });
    return users;
  }

  static async findById(id: number) {
    return User.findByPk(id, {
      attributes: { exclude: ["passwordHash", "failedLoginAttempts", "lockedUntil"] },
      include: [{ model: Role, as: "roles", through: { attributes: [] } }]
    });
  }

  static async invite(data: { email: string; roleId?: number; actorId: number }) {
    const email = data.email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("INVALID_EMAIL");
    return sequelize.transaction(async transaction => {
      const existing = await User.findOne({ where: { email }, transaction });
      if (existing) throw new Error("EMAIL_ALREADY_EXISTS");
      const role = data.roleId
        ? await Role.findByPk(data.roleId, { transaction })
        : await Role.findOne({ where: { name: "User" }, transaction });
      if (!role) throw new Error("ROLE_NOT_FOUND");
      const user = await User.create({
        email, passwordHash: null, firstName: null, lastName: null, isActive: false
      }, { transaction });
      await RoleUser.create({ userId: user.id, roleId: role.id }, { transaction });
      const rawToken = crypto.randomBytes(32).toString("hex");
      await AuthToken.create({
        userId: user.id,
        tokenHash: crypto.createHash("sha256").update(rawToken).digest("hex"),
        tokenType: "activation",
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
      }, { transaction });
      await AuditLog.create({
        userId: data.actorId, action: "USER_INVITED", entityType: "user", entityId: user.id,
        previousValues: null, newValues: { email, role: role.name, isActive: false } as any
      } as any, { transaction });
      const base = (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/$/, "");
      const activationUrl = `${base}/activar-cuenta?token=${rawToken}`;
      await sendInvitation(email, activationUrl);
      return publicUser(user);
    });
  }

  static async updateUser(id: number, data: any, actorId: number) {
    const allowed = ["email", "firstName", "lastName", "isActive"];
    return sequelize.transaction(async transaction => {
      const user = await User.findByPk(id, { transaction });
      if (!user) throw new Error("USER_NOT_FOUND");
      const previous = Object.fromEntries(allowed.map(k => [k, (user as any)[k]]));
      const patch: any = {};
      for (const key of allowed) if (data[key] !== undefined) patch[key] = data[key];
      if (patch.email) patch.email = String(patch.email).trim().toLowerCase();
      await user.update(patch, { transaction });
      if (data.roleId !== undefined) {
        const role = await Role.findByPk(Number(data.roleId), { transaction });
        if (!role) throw new Error("ROLE_NOT_FOUND");
        const oldRoles = await RoleUser.findAll({ where: { userId: id }, transaction });
        await RoleUser.destroy({ where: { userId: id }, transaction });
        await RoleUser.create({ userId: id, roleId: role.id }, { transaction });
        await AuditLog.create({
          userId: actorId, action: "USER_ROLE_CHANGED", entityType: "user", entityId: id,
          previousValues: { roleIds: oldRoles.map(r => r.roleId) } as any, newValues: { roleId: role.id, role: role.name } as any
        } as any, { transaction });
      }
      await AuditLog.create({
        userId: actorId, action: "USER_UPDATED", entityType: "user", entityId: id,
        previousValues: previous as any, newValues: patch as any
      } as any, { transaction });
      return publicUser(user);
    });
  }

  static async setActive(id: number, isActive: boolean, actorId: number) {
    return sequelize.transaction(async transaction => {
      const user = await User.findByPk(id, { transaction });
      if (!user) throw new Error("USER_NOT_FOUND");
      if (isActive && (!user.passwordHash || !user.firstName || !user.lastName)) throw new Error("USER_PROFILE_INCOMPLETE");
      const previous = { isActive: user.isActive };
      await user.update({ isActive }, { transaction });
      await AuditLog.create({
        userId: actorId, action: isActive ? "USER_REACTIVATED" : "USER_DEACTIVATED",
        entityType: "user", entityId: id, previousValues: previous as any, newValues: { isActive } as any
      } as any, { transaction });
      return { id: user.id, isActive: user.isActive };
    });
  }

  static async activate(token: string, data: { firstName: string; lastName: string; password: string }) {
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    return sequelize.transaction(async transaction => {
      const record = await AuthToken.findOne({
        where: { tokenHash, tokenType: "activation", expiresAt: { [Op.gt]: new Date() } },
        transaction
      });
      if (!record) throw new Error("ACTIVATION_TOKEN_INVALID");
      const user = await User.findByPk(record.userId, { transaction });
      if (!user || user.isActive) throw new Error("ACTIVATION_TOKEN_INVALID");
      if (!data.firstName?.trim() || !data.lastName?.trim() || typeof data.password !== "string" || data.password.length < 10) throw new Error("INVALID_PROFILE");
      const bcrypt = await import("bcryptjs");
      await user.update({
        firstName: data.firstName.trim(), lastName: data.lastName.trim(),
        passwordHash: await bcrypt.default.hash(data.password, 12), isActive: true
      }, { transaction });
      await record.destroy({ transaction });
      await AuditLog.create({
        userId: user.id, action: "USER_ACTIVATED", entityType: "user", entityId: user.id,
        previousValues: { isActive: false } as any, newValues: { isActive: true, profileCompleted: true } as any
      } as any, { transaction });
      return true;
    });
  }
}
