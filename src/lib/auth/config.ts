// Modo demonstração: SOMENTE em desenvolvimento (nunca em produção, mesmo que a variável vaze).
export const AUTH_DEMO =
  process.env.NEXT_PUBLIC_AUTH_DEMO === "true" && process.env.NODE_ENV !== "production";

// O botão "Continuar com Google" só aparece quando o OAuth está configurado no backend.
export const AUTH_GOOGLE = process.env.NEXT_PUBLIC_AUTH_GOOGLE === "true";

// Vazio = mesma origem (/api/auth/*). Para API externa: https://api.seudominio.com
export const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
