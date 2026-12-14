import { Request, Response, NextFunction } from "express";
import { UserService } from "./user.service.js";

export class UserController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try { res.json(await UserService.findAll()); } catch (error) { next(error); }
  }
  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await UserService.findById(Number(req.params.id));
      if (!user) { res.status(404).json({ message: "Usuario no encontrado" }); return; }
      res.json(user);
    } catch (error) { next(error); }
  }
  static async invite(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.body.email) { res.status(400).json({ message: "El correo electrónico es obligatorio." }); return; }
      const user = await UserService.invite({
        email: req.body.email, roleId: req.body.roleId ? Number(req.body.roleId) : undefined,
        actorId: res.locals.authUser.user.id
      });
      res.status(201).json({ message: "Invitación enviada.", user });
    } catch (error) { next(error); }
  }
  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await UserService.updateUser(Number(req.params.id), req.body, res.locals.authUser.user.id);
      res.json(user);
    } catch (error) { next(error); }
  }
  static async setActive(req: Request, res: Response, next: NextFunction) {
    try {
      if (typeof req.body.isActive !== "boolean") { res.status(400).json({ message: "isActive debe ser booleano." }); return; }
      if (!req.body.isActive && Number(req.params.id) === res.locals.authUser.user.id) {
        res.status(400).json({ message: "No puedes desactivar tu propia cuenta." }); return;
      }
      const user = await UserService.setActive(Number(req.params.id), req.body.isActive, res.locals.authUser.user.id);
      res.json({ id: user.id, isActive: user.isActive });
    } catch (error) { next(error); }
  }
}
