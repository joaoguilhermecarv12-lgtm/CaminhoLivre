import { AUTH_ROUTES } from "./routes";

const AUTH_PATHS: string[] = [
  AUTH_ROUTES.entrar,
  AUTH_ROUTES.cadastro,
  AUTH_ROUTES.esqueciSenha,
  AUTH_ROUTES.redefinirSenha,
];

/**
 * Valida o destino pós-login (callbackUrl / redirect).
 * Só aceita caminhos internos; qualquer outra coisa volta para `fallback`.
 * Também evita mandar a pessoa de volta para telas de autenticação (loop).
 */
export function getSafeRedirect(
  raw: string | string[] | null | undefined,
  fallback: string = AUTH_ROUTES.home
): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value || value.length > 2048) return fallback;
  if (!value.startsWith("/") || value.startsWith("//")) return fallback;
  if (/[\\\u0000-\u001f\u007f]/.test(value)) return fallback;

  let url: URL;
  try {
    url = new URL(value, "http://localhost");
  } catch {
    return fallback;
  }
  if (url.origin !== "http://localhost") return fallback;

  const isAuthPath = AUTH_PATHS.some(
    (p) => url.pathname === p || url.pathname.startsWith(`${p}/`)
  );
  if (isAuthPath) return fallback;

  return `${url.pathname}${url.search}${url.hash}`;
}
