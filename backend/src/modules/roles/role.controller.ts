import { Request, Response, NextFunction } from "express";

import { RoleService } from "./role.service.js";
import { AuditLog } from "../audit-logs/audit-log.model.js";

export class RoleController {

  static async getAll(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {

      const roles = await RoleService.findAll();

      res.json(roles);

    } catch (error) {
      next(error);
    }
  }


  static async getById(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const id = Number(req.params.id);

      const role = await RoleService.findById(id);

      if (!role) {
        res.status(404).json({
          message: "Role not found",
        });

        return;
      }

      res.json(role);

    } catch (error) {
      next(error);
    }
  }


  static async create(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { name, description } = req.body;

      if (!name || !description) {
        res.status(400).json({
          message: "name and description are required",
        });

        return;
      }

      const role = await RoleService.create({ name, description });
      await AuditLog.create({
        userId: res.locals.authUser.user.id, action: "ROLE_CREATED",
        entityType: "role", entityId: role.id, previousValues: null,
        newValues: { name, description } as any
      } as any);
      res.status(201).json(role);

    } catch (error) {
      next(error);
    }
  }


  static async update(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const id = Number(req.params.id);

      const role = await RoleService.findById(id);

      if (!role) {
        res.status(404).json({
          message: "Role not found",
        });

        return;
      }

      const previousValues = { name: role.name, description: role.description };
      const updatedRole = await RoleService.update(role, req.body);
      await AuditLog.create({
        userId: res.locals.authUser.user.id, action: "ROLE_UPDATED",
        entityType: "role", entityId: role.id, previousValues: previousValues as any,
        newValues: { name: updatedRole.name, description: updatedRole.description } as any
      } as any);
      res.json(updatedRole);

    } catch (error) {
      next(error);
    }
  }


  static async delete(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const id = Number(req.params.id);

      const role = await RoleService.findById(id);

      if (!role) {
        res.status(404).json({
          message: "Role not found",
        });

        return;
      }
      await AuditLog.create({
        userId: res.locals.authUser.user.id, action: "ROLE_DELETED",
        entityType: "role", entityId: role.id,
        previousValues: { name: role.name, description: role.description } as any,
        newValues: null
      } as any);
      await RoleService.delete(role);
      res.status(204).send();

    } catch (error) {
      next(error);
    }
  }
}