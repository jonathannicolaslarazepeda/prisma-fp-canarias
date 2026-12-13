import { RoleUser } from "../rbac/role-user.model.js";
import { User } from "../auth/user.model.js";
import { Role } from "../rbac/role.model.js";

const includeRole = {
  model: Role,
  as: "role",
  attributes: ["id", "name", "description"],
};

const includeUser = {
  model: User,
  as: "user",
  attributes: ["id", "firstName", "lastName", "email"],
};

export class RoleUserService {

  static async findAll() {
    return RoleUser.findAll({
      order: [["id", "ASC"]],
    });
  }

  static async findById(id: number) {
    return RoleUser.findByPk(id);
  }

  static async findAllEagerly() {
    return RoleUser.findAll({
      include: [includeRole, includeUser],
      order: [["id", "ASC"]],
    });
  }

  static async findEagerlyById(id: number) {
    return RoleUser.findByPk(id, {
      include: [includeRole, includeUser],
    });
  }

  static async create(data: {
    roleID: number;
    userID: number;
  }) {
    // Map API fields to Sequelize model attributes.
    return RoleUser.create({
      roleId: data.roleID,
      userId: data.userID,
    });
  }

  static async update(
    roleUser: RoleUser,
    data: {
      roleID?: number;
      userID?: number;
    }
  ) {
    // Preserve the existing API contract.
    return roleUser.update({
      ...(data.roleID !== undefined
        ? { roleId: data.roleID }
        : {}),
      ...(data.userID !== undefined
        ? { userId: data.userID }
        : {}),
    });
  }

  static async delete(roleUser: RoleUser) {
    await roleUser.destroy();
  }
}