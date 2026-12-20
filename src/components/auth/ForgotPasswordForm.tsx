"use client";

import Link from "next/link";
import { useState } from "react";
import { AUTH_ROUTES } from "@/lib/auth/routes";
import { fieldErrorsFromZod, forgotSchema } from "@/lib/auth/schemas";
import { AuthError, requestPasswordReset } from "@/lib/auth/auth-service";
import { describeAuthError } from "@/lib/auth/messages";
import { useCooldown } from "@/hooks/use-cooldown";
import { useSingleFlight } from "@/hooks/use-single-flight";
import { Alert, LiveStatus, StatePanel, SubmitButton, TextField } from "./fields";

const RESEND_COOLDOWN_SECONDS = 60;

export function ForgotPasswordForm() {
  const singleFlight = useSingleFlight();
  const cooldown = useCooldown();

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [resendNotice, setResendNotice] = useState<string | null>(null);

  async function send(address: string): Promise<boolean> {
    setFormError(null);
    setLoading(true);
    try {
      await requestPasswordReset(address);
      cooldown.start(RESEND_COOLDOWN_SECONDS);
      return true;
    } catch (error) {
      if (error instanceof AuthError && error.code === "RATE_LIMITED") {
        cooldown.start(error.retryAfter ?? RESEND_COOLDOWN_SECONDS);
      }
      setFormError(describeAuthError(error));
      return false;
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void singleFlight(async () => {
      if (cooldown.remaining > 0) return;
      const parsed = forgotSchema.safeParse({ email });
      if (!parsed.success) {
        setEmailError(fieldErrorsFromZod<"email">(parsed.error).email);
        document.getElementById("esqueci-email")?.focus();
        return;
      }
      setEmailError(undefined);
      if (await send(parsed.data.email)) setSent(true);
    });
  }

  function handleResend() {
    void singleFlight(async () => {
      if (cooldown.remaining > 0) return;
      setResendNotice(null);
      if (await send(email.trim())) setResendNotice("Pedido reenviado.");
    });
  }

  if (sent) {
    return (
      <>
        <StatePanel title="Verifique seu e-mail">
          <p>
            Se houver uma conta associada a este e-mail, enviamos as instruções para redefinir sua
            senha.
          </p>
          <p className="muted">Não chegou? Confira a caixa de spam ou peça um novo link abaixo.</p>
          <LiveStatus>{resendNotice && <Alert variant="success">{resendNotice}</Alert>}</LiveStatus>
          {formError && <Alert variant="error">{formError}</Alert>}
          <button
            type="button"
            className="btn-outline"
            onClick={handleResend}
            disabled={loading || cooldown.remaining > 0}
          >
            {loading
              ? "Reenviando…"
              : cooldown.remaining > 0
                ? `Reenviar link em ${cooldown.remaining}s`
                : "Reenviar link de recuperação"}
          </button>
        </StatePanel>

        <p className="switch-line">
          <Link href={AUTH_ROUTES.entrar} className="inline-link">
            Voltar para o login
          </Link>
        </p>
      </>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate aria-busy={loading}>
        {formError && <Alert variant="error">{formError}</Alert>}

        <TextField
          id="esqueci-email"
          label="E-mail"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (emailError) setEmailError(undefined);
          }}
          error={emailError}
          disabled={loading}
        />

        <SubmitButton loading={loading} loadingLabel="Enviando…">
          Enviar link de recuperação
        </SubmitButton>
      </form>

      <p className="switch-line">
        <Link href={AUTH_ROUTES.entrar} className="inline-link">
          Voltar para o login
        </Link>
      </p>
    </>
  );
}
