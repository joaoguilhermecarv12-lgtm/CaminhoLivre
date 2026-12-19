import Link from "next/link";
import React from "react";
import { Logo } from "@/components/brand/Logo";
import { AUTH_DEMO } from "@/lib/auth/config";
import { AUTH_ROUTES } from "@/lib/auth/routes";

/**
 * Painel central das telas de autenticação: logo (link para a página inicial),
 * título em linhas, subtítulo e o conteúdo (formulário). Deve ficar dentro de <AuthBackdrop>.
 */
export function AuthShell({
  titleLines,
  subtitle,
  size = "lg",
  children,
}: {
  titleLines: string[];
  subtitle?: string;
  size?: "lg" | "md";
  children: React.ReactNode;
}) {
  return (
    <main className="auth-container">
      {AUTH_DEMO && (
        <p className="demo-banner" role="note">
          Modo demonstração: nenhum dado é enviado a um servidor.
        </p>
      )}

      <header className="header" data-size={size}>
        <Link
          href={AUTH_ROUTES.home}
          className="brand-row"
          aria-label="Caminho Livre: voltar à página inicial"
        >
          <Logo size={28} color="#7fd1de" />
          <span className="brand-id">Acessibilidade urbana</span>
        </Link>
        <h1>
          {titleLines.map((line, i) => (
            <React.Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </h1>
        {subtitle && <p className="subtitle">{subtitle}</p>}
      </header>

      {children}
    </main>
  );
}
