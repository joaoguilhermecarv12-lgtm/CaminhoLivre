/**
 * MODO DEMONSTRAÇÃO — só carrega em desenvolvimento com NEXT_PUBLIC_AUTH_DEMO=true.
 * Serve apenas para testar os estados visuais. Não guarda nada e não chama servidor.
 *
 * E-mails de teste:
 *   erro@teste.com           → login: credenciais inválidas
 *   existe@teste.com         → cadastro: e-mail já cadastrado
 *   offline@teste.com        → qualquer fluxo: falha de rede
 *   autologin@teste.com      → cadastro: entra direto (sem verificar e-mail)
 * Redefinir senha: /redefinir-senha?token=demo (válido) ou ?token=expirado (inválido).
 */
import { AuthError, type RegisterResult } from "./auth-service";

const wait = (ms = 900) => new Promise((resolve) => setTimeout(resolve, ms));

function failIfOffline(email: string) {
  if (email.trim().toLowerCase() === "offline@teste.com") throw new AuthError("NETWORK");
}

export async function login(input: { email: string; password: string }): Promise<void> {
  await wait();
  failIfOffline(input.email);
  if (input.email.trim().toLowerCase() === "erro@teste.com") throw new AuthError("INVALID_CREDENTIALS");
}

export async function register(input: { email: string }): Promise<RegisterResult> {
  await wait();
  failIfOffline(input.email);
  const email = input.email.trim().toLowerCase();
  if (email === "existe@teste.com") throw new AuthError("EMAIL_ALREADY_REGISTERED");
  return { status: email === "autologin@teste.com" ? "authenticated" : "verification_required" };
}

export async function resendVerification(email: string): Promise<void> {
  await wait(600);
  failIfOffline(email);
}

export async function requestPasswordReset(email: string): Promise<void> {
  await wait();
  failIfOffline(email);
}

export async function resetPassword(input: { token: string }): Promise<void> {
  await wait();
  if (input.token === "expirado") throw new AuthError("TOKEN_INVALID");
}

export async function startGoogleLogin(): Promise<"authenticated"> {
  await wait(600);
  return "authenticated";
}
