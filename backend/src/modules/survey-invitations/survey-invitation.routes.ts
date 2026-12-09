import { Router } from "express";
import { SurveyInvitationController } from "./survey-invitation.controller.js";
import { bearerAuth } from "../../middlewares/bearer-auth.middleware.js";
import { authorize } from "../rbac/authorize.middleware.js";

const router = Router();

// Pública (antes de bearerAuth): abrir el formulario desde el enlace de la encuesta.
router.get("/token/:token", SurveyInvitationController.getByToken);

router.use(bearerAuth);

router.get("/", authorize('survey-invitation:read'), SurveyInvitationController.getAll);

router.get("/eagerly", authorize('survey-invitation:read'), SurveyInvitationController.getAllEagerly);

router.get("/eagerly/:id", authorize('survey-invitation:read'), SurveyInvitationController.getEagerlyById);

router.get("/:id", authorize('survey-invitation:read'), SurveyInvitationController.getById);

router.post("/", authorize('survey-invitation:create'), SurveyInvitationController.create);

router.post("/batch", authorize('survey-invitation:create'), SurveyInvitationController.createBatch);

router.put("/:id", authorize('survey-invitation:update'), SurveyInvitationController.update);

router.delete("/:id", authorize('survey-invitation:delete'), SurveyInvitationController.delete);

export default router;
