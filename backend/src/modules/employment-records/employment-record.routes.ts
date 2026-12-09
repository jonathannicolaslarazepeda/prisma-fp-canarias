import { Router } from "express";
import { EmploymentRecordController } from "./employment-record.controller.js";
import { bearerAuth } from "../../middlewares/bearer-auth.middleware.js";
import { authorize } from "../rbac/authorize.middleware.js";

const router = Router();

router.use(bearerAuth);

router.get("/", authorize('employment-record:read'), EmploymentRecordController.getAll);

router.get("/eagerly", authorize('employment-record:read'), EmploymentRecordController.getAllEagerly);

router.get("/eagerly/:id", authorize('employment-record:read'), EmploymentRecordController.getEagerlyById);

router.get("/student/:studentId", authorize('employment-record:read'), EmploymentRecordController.getAllByStudentId);

router.get("/student/:studentId/first-employment", authorize('employment-record:read'), EmploymentRecordController.getFirstEmployment);

router.get("/:id", authorize('employment-record:read'), EmploymentRecordController.getById);

router.post("/", authorize('employment-record:create'), EmploymentRecordController.create);

router.put("/:id", authorize('employment-record:update'), EmploymentRecordController.update);

router.delete("/:id", authorize('employment-record:delete'), EmploymentRecordController.delete);

export default router;
