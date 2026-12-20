"use client";

import * as React from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import { isAuthDemoMode, isGoogleAuthEnabled } from "@/lib/auth/auth-service";
import { passwordChecks } from "@/lib/auth/validation";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

type TextFieldProps = {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  disabled?: boolean;
  error?: string;
  hint?: string;
};

export function TextField({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  disabled = false,
  error,
  hint,
}: TextFieldProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy =
    [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
        />
        <span className="input-glow" aria-hidden="true" />
      </div>

      {hint ? (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} className="field-error" role="alert">
          <AlertCircle className="icon" size={16} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

type PasswordFieldProps = {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  disabled?: boolean;
  error?: string;
  children?: React.ReactNode;
};

export function PasswordField({
  id,
  name,
  label,
  value,
  onChange,
  placeholder,
  autoComplete,
  disabled = false,
  error,
  children,
}: PasswordFieldProps) {
  const [visible, setVisible] = React.useState(false);
  const errorId = `${id}-error`;

  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          className="has-toggle"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        <span className="input-glow" aria-hidden="true" />
        <button
          type="button"
          className="toggle-senha"
          onClick={() => setVisible((prev) => !prev)}
          disabled={disabled}
          aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
          aria-pressed={visible}
        >
          {visible ? (
            <EyeOff size={18} aria-hidden="true" />
          ) : (
            <Eye size={18} aria-hidden="true" />
          )}
        </button>
      </div>

      {children}

      {error ? (
        <p id={errorId} className="field-error" role="alert">
          <AlertCircle className="icon" size={16} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export function PasswordRequirements({ password }: { password: string }) {
  return (
    <div className="field-hint">
      <ul className="requisitos" aria-label="Requisitos da senha">
        {passwordChecks.map((rule) => {
          const ok = rule.test(password);
          return (
            <li key={rule.id} data-ok={ok ? "true" : "false"}>
              {ok ? (
                <Check size={14} aria-hidden="true" />
              ) : (
                <Circle size={12} aria-hidden="true" />
              )}
              <span>{rule.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

type AuthAlertProps = {
  variant: "error" | "success";
  children: React.ReactNode;
};

export function AuthAlert({ variant, children }: AuthAlertProps) {
  const isError = variant === "error";
  return (
    <div
      className={isError ? "alert alert-error" : "alert alert-success"}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
    >
      {isError ? (
        <AlertCircle className="icon" size={18} aria-hidden="true" />
      ) : (
        <CheckCircle2 className="icon" size={18} aria-hidden="true" />
      )}
      <span>{children}</span>
    </div>
  );
}

type MercuryButtonProps = {
  type?: "submit" | "button";
  loading?: boolean;
  loadingLabel?: string;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
};

export function MercuryButton({
  type = "submit",
  loading = false,
  loadingLabel = "Enviando...",
  disabled = false,
  onClick,
  children,
}: MercuryButtonProps) {
  return (
    <div className="submit-wrap" data-loading={loading ? "true" : "false"}>
      <LiquidMetalButton
        type={type}
        fullWidth
        loading={loading}
        disabled={disabled}
        onClick={onClick}
        className="text-[13px] font-bold uppercase tracking-[1.6px]"
      >
        {loading ? (
          <>
            <Loader2 size={16} aria-hidden="true" className="animate-spin" />
            <span>{loadingLabel}</span>
          </>
        ) : (
          children
        )}
      </LiquidMetalButton>
    </div>
  );
}

export function GoogleDividerAndButton({
  href,
  disabled = false,
}: {
  href: string;
  disabled?: boolean;
}) {
  if (!isGoogleAuthEnabled()) return null;

  return (
    <>
      <div className="divider" aria-hidden="true">
        <span className="line" />
        <span className="text">ou</span>
        <span className="line" />
      </div>

      {disabled ? (
        <LiquidMetalButton
          type="button"
          variant="secondary"
          fullWidth
          disabled
          className="text-sm font-semibold"
        >
          Continuar com Google
        </LiquidMetalButton>
      ) : (
        <LiquidMetalButton
          variant="secondary"
          fullWidth
          asChild
          className="text-sm font-semibold"
        >
          <a href={href}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M12 5.04c1.64 0 3.11.56 4.27 1.66l3.2-3.2C17.53 1.7 15.01.72 12 .72 7.42.72 3.47 3.35 1.54 7.18l3.73 2.9C6.16 7.14 8.85 5.04 12 5.04z"
              />
              <path
                fill="#4285F4"
                d="M23.04 12.27c0-.76-.07-1.49-.19-2.2H12v4.36h6.2c-.27 1.44-1.08 2.66-2.3 3.48l3.7 2.87c2.16-1.99 3.44-4.93 3.44-8.51z"
              />
              <path
                fill="#FBBC05"
                d="M5.27 13.92a6.98 6.98 0 0 1 0-4.44L1.54 6.58a11.27 11.27 0 0 0 0 10.24l3.73-2.9z"
              />
              <path
                fill="#34A853"
                d="M12 23.28c3.04 0 5.59-1.01 7.45-2.73l-3.7-2.87c-1.01.68-2.3 1.09-3.75 1.09-3.15 0-5.84-2.1-6.73-4.99L1.54 16.68c1.93 3.83 5.88 6.6 10.46 6.6z"
              />
            </svg>
            <span>Continuar com Google</span>
          </a>
        </LiquidMetalButton>
      )}
    </>
  );
}

export function DemoBanner() {
  if (!isAuthDemoMode()) return null;

  return (
    <p className="demo-banner" role="note">
      Modo demonstração ativo (somente desenvolvimento). Use{" "}
      <strong>erro@teste.com</strong>, <strong>existe@teste.com</strong> ou{" "}
      <strong>offline@teste.com</strong> para testar erros.
    </p>
  );
}
