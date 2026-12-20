import * as React from "react";
import Link from "next/link";
import { AUTH_ROUTES } from "@/lib/auth/routes";

type AuthShellProps = {
  titleLines: readonly string[];
  subtitle?: string;
  size?: "lg" | "md";
  children: React.ReactNode;
};

export function AuthShell({
  titleLines,
  subtitle,
  size = "lg",
  children,
}: AuthShellProps) {
  return (
    <main className="auth-container">
      <header className="header" data-size={size}>
        <Link href={AUTH_ROUTES.home} className="brand-row">
          <svg
            width="28"
            height="28"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
          >
            <rect
              width="36"
              height="36"
              rx="10"
              fill="rgba(255, 255, 255, 0.12)"
            />
            <path
              d="M9 24V15C9 12.2386 11.2386 10 14 10H19M14 21L18.5 25L27 14"
              stroke="currentColor"
              strokeWidth="2.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="brand-id">Caminho Livre</span>
        </Link>

        <h1>
          {titleLines.map((line, index) => (
            <React.Fragment key={`${line}-${index}`}>
              {index > 0 ? <br /> : null}
              {line}
            </React.Fragment>
          ))}
        </h1>

        {subtitle ? <p className="subtitle">{subtitle}</p> : null}
      </header>

      {children}
    </main>
  );
}
