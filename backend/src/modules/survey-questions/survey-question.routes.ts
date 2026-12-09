import { Router } from "express";
import { SurveyQuestionController } from "./survey-question.controller.js";
import { bearerAuth } from "../../middlewares/bearer-auth.middleware.js";
import { authorize } from "../rbac/authorize.middleware.js";

const router = Router();

router.use(bearerAuth);

router.get("/", authorize('survey-question:read'), SurveyQuestionController.getAll);

router.get("/eagerly", authorize('survey-question:read'), SurveyQuestionController.getAllEagerly);

router.get("/eagerly/:id", authorize('survey-question:read'), SurveyQuestionController.getEagerlyById);

router.get("/:id", authorize('survey-question:read'), SurveyQuestionController.getById);

router.post("/", authorize('survey-question:create'), SurveyQuestionController.create);

router.put("/:id", authorize('survey-question:update'), SurveyQuestionController.update);

router.delete("/:id", authorize('survey-question:delete'), SurveyQuestionController.delete);

export default router;
