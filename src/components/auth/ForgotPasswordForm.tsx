"use client";

import * as React from "react";
import Link from "next/link";
import { forgotPassword } from "@/lib/auth/auth-service";
import { AUTH_ROUTES } from "@/lib/auth/routes";
import { forgotPasswordSchema, getFirstZodErrors } from "@/lib/auth/validation";
import {
  AuthAlert,
  DemoBanner,
  MercuryButton,
  TextField,
} from "@/components/auth/fields";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

export function ForgotPasswordForm() {
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const [email, setEmail] = React.useState("");
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [cooldown, setCooldown] = React.useState(0);

  React.useEffect(() => {
    if (submittedEmail) {
      headingRef.current?.focus();
    }
  }, [submittedEmail]);

  React.useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const parsed = forgotPasswordSchema.safeParse({ email });
    if (!parsed.success) {
      setFieldErrors(getFirstZodErrors(parsed.error.issues));
      return;
    }

    setFieldErrors({});
    setLoading(true);
    const result = await forgotPassword(parsed.data);
    setLoading(false);

    if (!result.ok) {
      setFormError(result.message);
      if (result.retryAfterSeconds) {
        setCooldown(result.retryAfterSeconds);
      }
      return;
    }

    setSubmittedEmail(parsed.data.email);
  }

  if (submittedEmail) {
    return (
      <section className="state-panel" aria-live="polite">
        <h2 ref={headingRef} tabIndex={-1}>
          Verifique seu e-mail
        </h2>
        <p>
          Se existir uma conta associada a <strong>{submittedEmail}</strong>,
          enviamos um link para redefinir sua senha. Confira também a pasta de spam.
        </p>

        <div className="submit-wrap" data-loading="false">
          <LiquidMetalButton
            fullWidth
            asChild
            className="text-[13px] font-bold uppercase tracking-[1.6px]"
          >
            <Link href={AUTH_ROUTES.entrar}>Voltar para entrar</Link>
          </LiquidMetalButton>
        </div>

        <p className="switch-line">
          <button
            type="button"
            className="text-link"
            onClick={() => setSubmittedEmail(null)}
          >
            Usar outro e-mail
          </button>
        </p>
      </section>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <DemoBanner />

      {formError ? <AuthAlert variant="error">{formError}</AuthAlert> : null}

      <TextField
        id="forgot-email"
        name="email"
        label="E-mail da conta"
        type="email"
        value={email}
        onChange={setEmail}
        placeholder="voce@exemplo.com"
        autoComplete="email"
        disabled={loading || cooldown > 0}
        error={fieldErrors.email}
      />

      <MercuryButton
        loading={loading}
        loadingLabel="Enviando..."
        disabled={cooldown > 0}
      >
        {cooldown > 0 ? `Aguarde ${cooldown}s` : "Enviar link"}
      </MercuryButton>

      <p className="switch-line">
        <Link href={AUTH_ROUTES.entrar} className="inline-link">
          Voltar para entrar
        </Link>
      </p>
    </form>
  );
}
