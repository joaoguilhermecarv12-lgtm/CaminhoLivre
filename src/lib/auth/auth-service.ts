/**
 * Camada única de autenticação do front-end.
 * Todas as telas (entrar, cadastro, esqueci-senha, redefinir-senha) passam por aqui.
 *
 * - Fala com o backend por `POST {API_BASE}/api/auth/*` (JSON, cookies httpOnly).
 * - Senhas só viajam no corpo do POST: nunca em URL, localStorage ou console.
 * - Se o endpoint não existir ou o servidor estiver fora, lança AuthError("UNAVAILABLE"/"NETWORK"):
 *   NUNCA simula sucesso. O modo demonstração (apenas em desenvolvimento) é explícito e
 *   aparece com um aviso na tela.
 */
import { API_BASE, AUTH_DEMO } from "./config";

export type AuthErrorCode =
  | "INVALID_CREDENTIALS"
  | "EMAIL_NOT_VERIFIED"
  | "EMAIL_ALREADY_REGISTERED"
  | "WEAK_PASSWORD"
  | "TOKEN_INVALID"
  | "RATE_LIMITED"
  | "NETWORK"
  | "UNAVAILABLE"
  | "UNKNOWN";

const KNOWN_CODES: AuthErrorCode[] = [
  "INVALID_CREDENTIALS",
  "EMAIL_NOT_VERIFIED",
  "EMAIL_ALREADY_REGISTERED",
  "WEAK_PASSWORD",
  "TOKEN_INVALID",
  "RATE_LIMITED",
];

export class AuthError extends Error {
  readonly code: AuthErrorCode;
  /** Segundos até poder tentar de novo (quando o servidor informa). */
  readonly retryAfter?: number;

  constructor(code: AuthErrorCode, retryAfter?: number) {
    super(code);
    this.name = "AuthError";
    this.code = code;
    this.retryAfter = retryAfter;
  }
}

function isKnownCode(value: unknown): value is AuthErrorCode {
  return typeof value === "string" && (KNOWN_CODES as string[]).includes(value);
}

function parseRetryAfter(header: string | null): number | undefined {
  if (!header) return undefined;
  const n = Number(header);
  return Number.isFinite(n) && n > 0 ? Math.ceil(n) : undefined;
}

function toAuthError(res: Response, data: unknown): AuthError {
  const code = (data as { code?: unknown } | null)?.code;
  const retryAfter = parseRetryAfter(res.headers.get("Retry-After"));
  if (isKnownCode(code)) return new AuthError(code, retryAfter);

  switch (res.status) {
    case 401:
      return new AuthError("INVALID_CREDENTIALS");
    case 409:
      return new AuthError("EMAIL_ALREADY_REGISTERED");
    case 410:
      return new AuthError("TOKEN_INVALID");
    case 429:
      return new AuthError("RATE_LIMITED", retryAfter);
    case 404:
    case 502:
    case 503:
    case 504:
      return new AuthError("UNAVAILABLE");
    default:
      return new AuthError(res.status >= 500 ? "UNAVAILABLE" : "UNKNOWN");
  }
}

async function post<T = unknown>(path: string, body: unknown): Promise<T | null> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      credentials: "include",
      cache: "no-store",
    });
  } catch {
    throw new AuthError("NETWORK");
  }

  const data = (await res.json().catch(() => null)) as T | null;
  if (!res.ok) throw toAuthError(res, data);
  return data;
}

/* ------------------------------ API pública ------------------------------ */

export type RegisterResult = { status: "authenticated" | "verification_required" };

export async function login(input: { email: string; password: string }): Promise<void> {
  if (AUTH_DEMO) return (await import("./auth-demo")).login(input);
  await post("/api/auth/login", input);
}

export async function register(input: {
  name: string;
  email: string;
  password: string;
  acceptedTerms: true;
}): Promise<RegisterResult> {
  if (AUTH_DEMO) return (await import("./auth-demo")).register(input);
  const data = await post<{ status?: string }>("/api/auth/register", input);
  return { status: data?.status === "authenticated" ? "authenticated" : "verification_required" };
}

export async function resendVerification(email: string): Promise<void> {
  if (AUTH_DEMO) return (await import("./auth-demo")).resendVerification(email);
  await post("/api/auth/resend-verification", { email });
}

export async function requestPasswordReset(email: string): Promise<void> {
  if (AUTH_DEMO) return (await import("./auth-demo")).requestPasswordReset(email);
  await post("/api/auth/forgot-password", { email });
}

export async function resetPassword(input: { token: string; password: string }): Promise<void> {
  if (AUTH_DEMO) return (await import("./auth-demo")).resetPassword(input);
  await post("/api/auth/reset-password", input);
}

/** "redirected": o navegador está indo para o Google. "authenticated": sessão criada (demo). */
export async function startGoogleLogin(redirectTo: string): Promise<"redirected" | "authenticated"> {
  if (AUTH_DEMO) return (await import("./auth-demo")).startGoogleLogin();
  window.location.assign(`${API_BASE}/api/auth/google?redirect=${encodeURIComponent(redirectTo)}`);
  return "redirected";
}
