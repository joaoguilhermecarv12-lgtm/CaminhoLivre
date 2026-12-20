import { AuthError } from "./auth-service";

/** Mensagens amigáveis em português para cada erro do serviço de autenticação. */
export function describeAuthError(error: unknown): string {
  if (error instanceof AuthError) {
    switch (error.code) {
      case "INVALID_CREDENTIALS":
        return "E-mail ou senha incorretos. Confira seus dados e tente novamente.";
      case "EMAIL_NOT_VERIFIED":
        return "Seu e-mail ainda não foi confirmado. Abra o link que enviamos para a sua caixa de entrada.";
      case "EMAIL_ALREADY_REGISTERED":
        return "Já existe uma conta com este e-mail. Entre na sua conta ou recupere a senha.";
      case "WEAK_PASSWORD":
        return "Esta senha é considerada fraca. Escolha uma senha mais longa e menos previsível.";
      case "TOKEN_INVALID":
        return "Este link é inválido ou expirou.";
      case "RATE_LIMITED":
        return "Muitas tentativas seguidas. Aguarde um pouco e tente novamente.";
      case "NETWORK":
        return "Não foi possível conectar. Verifique sua internet e tente novamente.";
      case "UNAVAILABLE":
        return "O serviço de autenticação está indisponível no momento. Tente novamente em instantes.";
      default:
        return "Algo deu errado. Tente novamente.";
    }
  }
  return "Algo deu errado. Tente novamente.";
}
