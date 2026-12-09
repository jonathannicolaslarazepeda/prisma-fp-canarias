import { Router } from "express";
import { SurveyController } from "./survey.controller.js";
import { bearerAuth } from "../../middlewares/bearer-auth.middleware.js";
import { authorize } from "../rbac/authorize.middleware.js";

const router = Router();

router.use(bearerAuth);

router.get("/", authorize('survey:read'), SurveyController.getAll);

router.get("/eagerly", authorize('survey:read'), SurveyController.getAllEagerly);

router.get("/eagerly/:id", authorize('survey:read'), SurveyController.getEagerlyById);

router.get("/active", authorize('survey:read'), SurveyController.getActive);

router.get("/:id/summary", authorize('survey:read'), SurveyController.getSummary);

router.get("/:id", authorize('survey:read'), SurveyController.getById);

router.post("/", authorize('survey:create'), SurveyController.create);

router.put("/:id", authorize('survey:update'), SurveyController.update);

router.delete("/:id", authorize('survey:delete'), SurveyController.delete);

export default router;
