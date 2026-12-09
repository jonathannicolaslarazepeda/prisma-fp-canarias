import { Router } from "express";
import { InternshipController } from "./internship.controller.js";
import { bearerAuth } from "../../middlewares/bearer-auth.middleware.js";
import { authorize } from "../rbac/authorize.middleware.js";

const router = Router();

router.use(bearerAuth);

router.get("/", authorize('internship:read'), InternshipController.getAll);

router.get("/eagerly", authorize('internship:read'), InternshipController.getAllEagerly);

router.get("/eagerly/:id", authorize('internship:read'), InternshipController.getEagerlyById);

router.get("/hiring-rate", authorize('internship:read'), InternshipController.getHiringRate);

router.get("/student/:studentId", authorize('internship:read'), InternshipController.getAllByStudentId);

router.get("/:id", authorize('internship:read'), InternshipController.getById);

router.post("/", authorize('internship:create'), InternshipController.create);

router.put("/:id", authorize('internship:update'), InternshipController.update);

router.delete("/:id", authorize('internship:delete'), InternshipController.delete);

export default router;
