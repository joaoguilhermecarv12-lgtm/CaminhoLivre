export type AuthErrorCode =
  | "INVALID_CREDENTIALS"
  | "EMAIL_NOT_VERIFIED"
  | "EMAIL_ALREADY_REGISTERED"
  | "WEAK_PASSWORD"
  | "TOKEN_INVALID"
  | "RATE_LIMITED"
  | "NETWORK_ERROR"
  | "UNKNOWN_ERROR";

export type AuthFailure = {
  ok: false;
  code: AuthErrorCode;
  message: string;
  retryAfterSeconds?: number;
};

export type AuthSuccess<T> = {
  ok: true;
  data: T;
};

export type AuthResult<T> = AuthSuccess<T> | AuthFailure;

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  acceptedTerms: true;
};

export type RegisterResponse = {
  status: "authenticated" | "verification_required";
};

export type ForgotPasswordPayload = {
  email: string;
};

export type ResetPasswordPayload = {
  token: string;
  password: string;
};

const ERROR_MESSAGES: Record<AuthErrorCode, string> = {
  INVALID_CREDENTIALS: "E-mail ou senha incorretos. Confira os dados e tente novamente.",
  EMAIL_NOT_VERIFIED: "Confirme seu e-mail antes de entrar. Você pode reenviar o link abaixo.",
  EMAIL_ALREADY_REGISTERED: "Já existe uma conta cadastrada com este e-mail.",
  WEAK_PASSWORD: "A senha não atende aos requisitos mínimos de segurança.",
  TOKEN_INVALID: "Este link é inválido ou expirou. Solicite um novo link de recuperação.",
  RATE_LIMITED: "Muitas tentativas em sequência. Aguarde alguns instantes e tente novamente.",
  NETWORK_ERROR: "Não foi possível conectar ao servidor. Verifique sua internet e tente de novo.",
  UNKNOWN_ERROR: "Ocorreu um erro inesperado. Tente novamente em instantes.",
};

export function isAuthDemoMode(): boolean {
  return (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_AUTH_DEMO === "true"
  );
}

export function isGoogleAuthEnabled(): boolean {
  return process.env.NEXT_PUBLIC_AUTH_GOOGLE === "true";
}

function getApiBaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_API_URL ?? "").trim();
  if (!raw) return "";
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return "";
    }
    return parsed.origin + parsed.pathname.replace(/\/+$/, "");
  } catch {
    return "";
  }
}

export function getGoogleAuthUrl(redirectTo: string): string {
  const base = getApiBaseUrl();
  const query = new URLSearchParams({ redirect: redirectTo });
  return `${base}/api/auth/google?${query.toString()}`;
}

function parseErrorCode(raw: unknown, status: number): AuthErrorCode {
  if (raw && typeof raw === "object" && "code" in raw) {
    const code = (raw as { code?: unknown }).code;
    if (typeof code === "string" && code in ERROR_MESSAGES) {
      return code as AuthErrorCode;
    }
  }

  if (status === 401) return "INVALID_CREDENTIALS";
  if (status === 403) return "EMAIL_NOT_VERIFIED";
  if (status === 409) return "EMAIL_ALREADY_REGISTERED";
  if (status === 422) return "WEAK_PASSWORD";
  if (status === 400 || status === 410) return "TOKEN_INVALID";
  if (status === 429) return "RATE_LIMITED";
  return "UNKNOWN_ERROR";
}

function parseRetryAfter(headerValue: string | null): number | undefined {
  if (!headerValue) return undefined;
  const seconds = Number(headerValue);
  if (Number.isFinite(seconds) && seconds > 0) {
    return Math.ceil(seconds);
  }
  return undefined;
}

async function delay(ms: number): Promise<void> {
  await new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

const REQUEST_TIMEOUT_MS = 15000;

async function postJson<T>(path: string, body: unknown): Promise<AuthResult<T>> {
  const url = `${getApiBaseUrl()}${path}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      cache: "no-store",
      signal: controller.signal,
      body: JSON.stringify(body),
    });

    if (response.ok) {
      const contentType = response.headers.get("content-type") ?? "";
      if (response.status === 204 || contentType.indexOf("application/json") === -1) {
        return { ok: true, data: {} as T };
      }
      const data = (await response.json()) as T;
      return { ok: true, data };
    }

    let parsedBody: unknown = null;
    try {
      parsedBody = await response.json();
    } catch {
      parsedBody = null;
    }

    const code = parseErrorCode(parsedBody, response.status);
    const retryAfterSeconds = parseRetryAfter(response.headers.get("Retry-After"));
    return {
      ok: false,
      code,
      message: ERROR_MESSAGES[code],
      retryAfterSeconds,
    };
  } catch {
    return {
      ok: false,
      code: "NETWORK_ERROR",
      message: ERROR_MESSAGES.NETWORK_ERROR,
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function login(payload: LoginPayload): Promise<AuthResult<Record<string, never>>> {
  const email = payload.email.trim().toLowerCase();

  if (isAuthDemoMode()) {
    await delay(500);
    if (email === "offline@teste.com") {
      return { ok: false, code: "NETWORK_ERROR", message: ERROR_MESSAGES.NETWORK_ERROR };
    }
    if (email === "erro@teste.com") {
      return { ok: false, code: "INVALID_CREDENTIALS", message: ERROR_MESSAGES.INVALID_CREDENTIALS };
    }
    if (email === "verificar@teste.com") {
      return { ok: false, code: "EMAIL_NOT_VERIFIED", message: ERROR_MESSAGES.EMAIL_NOT_VERIFIED };
    }
    return { ok: true, data: {} };
  }

  return postJson<Record<string, never>>("/api/auth/login", {
    email,
    password: payload.password,
  });
}

export async function register(payload: RegisterPayload): Promise<AuthResult<RegisterResponse>> {
  const email = payload.email.trim().toLowerCase();

  if (isAuthDemoMode()) {
    await delay(600);
    if (email === "offline@teste.com") {
      return { ok: false, code: "NETWORK_ERROR", message: ERROR_MESSAGES.NETWORK_ERROR };
    }
    if (email === "existe@teste.com") {
      return {
        ok: false,
        code: "EMAIL_ALREADY_REGISTERED",
        message: ERROR_MESSAGES.EMAIL_ALREADY_REGISTERED,
      };
    }
    if (email === "autologin@teste.com") {
      return { ok: true, data: { status: "authenticated" } };
    }
    return { ok: true, data: { status: "verification_required" } };
  }

  return postJson<RegisterResponse>("/api/auth/register", {
    name: payload.name.trim(),
    email,
    password: payload.password,
    acceptedTerms: true,
  });
}

export async function resendVerification(
  email: string
): Promise<AuthResult<Record<string, never>>> {
  const normalized = email.trim().toLowerCase();

  if (isAuthDemoMode()) {
    await delay(450);
    if (normalized === "offline@teste.com") {
      return { ok: false, code: "NETWORK_ERROR", message: ERROR_MESSAGES.NETWORK_ERROR };
    }
    return { ok: true, data: {} };
  }

  return postJson<Record<string, never>>("/api/auth/resend-verification", {
    email: normalized,
  });
}

export async function forgotPassword(
  payload: ForgotPasswordPayload
): Promise<AuthResult<Record<string, never>>> {
  const email = payload.email.trim().toLowerCase();

  if (isAuthDemoMode()) {
    await delay(500);
    if (email === "offline@teste.com") {
      return { ok: false, code: "NETWORK_ERROR", message: ERROR_MESSAGES.NETWORK_ERROR };
    }
    return { ok: true, data: {} };
  }

  return postJson<Record<string, never>>("/api/auth/forgot-password", { email });
}

export async function resetPassword(
  payload: ResetPasswordPayload
): Promise<AuthResult<Record<string, never>>> {
  if (isAuthDemoMode()) {
    await delay(500);
    if (payload.token === "expirado" || payload.token.trim().length === 0) {
      return { ok: false, code: "TOKEN_INVALID", message: ERROR_MESSAGES.TOKEN_INVALID };
    }
    return { ok: true, data: {} };
  }

  return postJson<Record<string, never>>("/api/auth/reset-password", {
    token: payload.token,
    password: payload.password,
  });
}
