import { Request, Response, NextFunction } from "express";
export function errorMiddleware(error: Error, req: Request, res: Response, next: NextFunction) {
  console.error(error);
  const known: Record<string, [number, string]> = {
    EMAIL_ALREADY_EXISTS: [409, "Ya existe una cuenta con ese correo electrónico."],
    INVALID_EMAIL: [400, "El correo electrónico no es válido."],
    ROLE_NOT_FOUND: [404, "El rol seleccionado no existe."],
    USER_NOT_FOUND: [404, "Usuario no encontrado."],
    USER_PROFILE_INCOMPLETE: [409, "El usuario debe completar la activación antes de reactivar su cuenta."],
    ACTIVATION_TOKEN_INVALID: [400, "El enlace de activación no es válido o ha caducado."],
    INVALID_PROFILE: [400, "Completa nombre y apellidos e introduce una contraseña de al menos 10 caracteres."],
    MAIL_NOT_CONFIGURED: [503, "El servicio de correo no está configurado."],
    EMAIL_SEND_FAILED: [502, "No se pudo enviar el correo de invitación."]
  };
  const match = known[error.message];
  res.status(match?.[0] ?? 500).json({ message: match?.[1] ?? "Error interno del servidor" });
}
