"use client";

import Link from "next/link";
import React, { useEffect, useId, useRef, useState } from "react";
import { AlertCircle, Check, CheckCircle2, Circle, Eye, EyeOff, Loader2 } from "lucide-react";
import { passwordRules } from "@/lib/auth/schemas";

/* ------------------------------ Mensagens ------------------------------ */

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="field-error">
      <AlertCircle size={18} aria-hidden="true" className="icon" />
      <span>{message}</span>
    </p>
  );
}

export function Alert({
  variant,
  children,
}: {
  variant: "error" | "success";
  children: React.ReactNode;
}) {
  const Icon = variant === "error" ? AlertCircle : CheckCircle2;
  return (
    <div role={variant === "error" ? "alert" : undefined} className={`alert alert-${variant}`}>
      <Icon size={20} aria-hidden="true" className="icon" />
      <div>{children}</div>
    </div>
  );
}

/** Região sempre presente: leitores de tela anunciam o que aparecer aqui. */
export function LiveStatus({ children }: { children?: React.ReactNode }) {
  return <div aria-live="polite">{children}</div>;
}

/* -------------------------------- Campos -------------------------------- */

type TextFieldProps = Omit<React.ComponentProps<"input">, "id"> & {
  id: string;
  label: string;
  error?: string;
  hint?: React.ReactNode;
  trailing?: React.ReactNode;
};

export function TextField({
  id,
  label,
  error,
  hint,
  trailing,
  "aria-describedby": extraDescribedBy,
  ...props
}: TextFieldProps) {
  const errorId = `${id}-erro`;
  const hintId = `${id}-dica`;
  const describedBy =
    [extraDescribedBy, hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...props}
        />
        <div className="input-glow"></div>
        {trailing}
      </div>
      {hint && (
        <div id={hintId} className="field-hint">
          {hint}
        </div>
      )}
      <FieldError id={errorId} message={error} />
    </div>
  );
}

export function PasswordField(props: Omit<TextFieldProps, "type" | "trailing">) {
  const [show, setShow] = useState(false);
  return (
    <TextField
      {...props}
      type={show ? "text" : "password"}
      className="has-toggle"
      trailing={
        <button
          type="button"
          className="toggle-senha"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Ocultar senha" : "Mostrar senha"}
          aria-pressed={show}
        >
          {show ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
        </button>
      }
    />
  );
}

export function PasswordRequirements({ value }: { value: string }) {
  return (
    <ul className="requisitos" aria-label="Requisitos da senha">
      {passwordRules.map((rule) => {
        const ok = rule.test(value);
        return (
          <li key={rule.id} data-ok={ok}>
            {ok ? <Check size={16} aria-hidden="true" /> : <Circle size={16} aria-hidden="true" />}
            <span>
              {rule.label}
              <span className="sr-only">{ok ? " (atendido)" : " (pendente)"}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Foca o primeiro campo com erro, na ordem do formulário. */
export function focusFirstError(
  order: readonly (readonly [field: string, elementId: string])[],
  errors: Record<string, string | undefined>
) {
  const first = order.find(([field]) => errors[field]);
  if (first) document.getElementById(first[1])?.focus();
}

/* -------------------------------- Botões -------------------------------- */

export function SubmitButton({
  loading,
  loadingLabel,
  children,
}: {
  loading: boolean;
  loadingLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div className="submit-wrap" data-loading={loading}>
      <div className="mercury-drop"></div>
      <button type="submit" className="btn-base" disabled={loading}>
        {loading ? (
          <>
            <Loader2 size={20} className="animate-spin" aria-hidden="true" />
            {loadingLabel}
          </>
        ) : (
          children
        )}
      </button>
    </div>
  );
}

/** Mesmo visual do botão principal, mas como link de navegação. */
export function LinkButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <div className="submit-wrap">
      <div className="mercury-drop"></div>
      <Link href={href} className="btn-base">
        {children}
      </Link>
    </div>
  );
}

export function Divider() {
  return (
    <div className="divider" role="separator" aria-orientation="horizontal">
      <span className="line" />
      <span className="text">ou</span>
      <span className="line" />
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.81z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.94H1.28v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.29 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.28a12 12 0 0 0 0 10.8l4.01-3.1z" />
      <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.28 6.6l4.01 3.1C6.23 6.86 8.88 4.75 12 4.75z" />
    </svg>
  );
}

export function GoogleButton({
  onClick,
  disabled,
}: {
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button type="button" className="btn-outline" onClick={onClick} disabled={disabled}>
      <GoogleIcon />
      Continuar com Google
    </button>
  );
}

/* ----------------------- Painel de estado (sucesso etc.) ----------------------- */

/** Troca o formulário por uma mensagem e leva o foco ao título (teclado e leitor de tela). */
export function StatePanel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const headingId = useId();
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <section className="state-panel" aria-labelledby={headingId}>
      <h2 id={headingId} ref={ref} tabIndex={-1}>
        {title}
      </h2>
      {children}
    </section>
  );
}
