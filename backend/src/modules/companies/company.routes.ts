import { Router } from "express";
import { CompanyController } from "./company.controller.js";
import { bearerAuth } from "../../middlewares/bearer-auth.middleware.js";
import { authorize } from "../rbac/authorize.middleware.js";

const router = Router();

router.use(bearerAuth);

router.get("/", authorize('company:read'), CompanyController.getAll);

router.get("/eagerly", authorize('company:read'), CompanyController.getAllEagerly);

router.get("/eagerly/:id", authorize('company:read'), CompanyController.getEagerlyById);

router.get("/:id", authorize('company:read'), CompanyController.getById);

router.post("/", authorize('company:create'), CompanyController.create);

router.put("/:id", authorize('company:update'), CompanyController.update);

router.delete("/:id", authorize('company:delete'), CompanyController.delete);

export default router;
