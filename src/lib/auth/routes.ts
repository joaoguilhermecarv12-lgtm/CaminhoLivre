export const AUTH_ROUTES = {
  home: "/",
  entrar: "/entrar",
  cadastro: "/cadastro",
  esqueciSenha: "/esqueci-senha",
  redefinirSenha: "/redefinir-senha",
} as const;

/** Mantém o destino pós-login ao navegar entre as telas de autenticação. */
export function withCallback(path: string, redirectTo: string): string {
  return redirectTo && redirectTo !== AUTH_ROUTES.home
    ? `${path}?callbackUrl=${encodeURIComponent(redirectTo)}`
    : path;
}
