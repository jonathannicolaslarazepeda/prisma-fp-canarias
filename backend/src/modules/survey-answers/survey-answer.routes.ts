import { Router } from "express";
import { SurveyAnswerController } from "./survey-answer.controller.js";
import { bearerAuth } from "../../middlewares/bearer-auth.middleware.js";
import { authorize } from "../rbac/authorize.middleware.js";

const router = Router();

// Pública (antes de bearerAuth): enviar las respuestas desde el enlace de la encuesta.
router.post("/token/:token", SurveyAnswerController.submitByToken);

router.use(bearerAuth);

router.get("/", authorize('survey-answer:read'), SurveyAnswerController.getAll);

router.get("/eagerly", authorize('survey-answer:read'), SurveyAnswerController.getAllEagerly);

router.get("/eagerly/:id", authorize('survey-answer:read'), SurveyAnswerController.getEagerlyById);

router.get("/:id", authorize('survey-answer:read'), SurveyAnswerController.getById);

router.post("/", authorize('survey-answer:create'), SurveyAnswerController.create);

router.put("/:id", authorize('survey-answer:update'), SurveyAnswerController.update);

router.delete("/:id", authorize('survey-answer:delete'), SurveyAnswerController.delete);

export default router;
