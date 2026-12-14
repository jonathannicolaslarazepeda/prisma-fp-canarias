import { Router } from "express";
import { AuthController } from "./auth.controller.js";
import { extractBasicAuthHeader } from "../../middlewares/basic-auth.middleware.js";
import { bearerAuth } from "../../middlewares/bearer-auth.middleware.js";
import { RbacService } from "../rbac/rbac.service.js";
import { UserService } from "../users/user.service.js";
const router = Router();
router.post("/activate", async (req, res, next) => {
  try {
    await UserService.activate(req.body.token, req.body);
    res.json({ message: "Cuenta activada correctamente." });
  } catch (error) { next(error); }
});
router.get("/me", bearerAuth, async (req, res, next) => {
  try {
    const user = res.locals.authUser.user;
    const full = await RbacService.getUserPermissions(user.id);
    const roles = (full?.roles ?? []).map(role => role.name);
    res.json({
      id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName,
      roles, isAdministrator: roles.includes("Administrator IT")
    });
  } catch (error) { next(error); }
});
router.post("/login", extractBasicAuthHeader, AuthController.login);
export default router;
