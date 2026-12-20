"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  getGoogleAuthUrl,
  register,
  resendVerification,
} from "@/lib/auth/auth-service";
import { AUTH_ROUTES } from "@/lib/auth/routes";
import { getFirstZodErrors, registerSchema } from "@/lib/auth/validation";
import { LEGAL_LINKS } from "@/lib/legal";
import {
  AuthAlert,
  DemoBanner,
  GoogleDividerAndButton,
  MercuryButton,
  PasswordField,
  PasswordRequirements,
  TextField,
} from "@/components/auth/fields";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

export function RegisterForm({ redirectTo = "/" }: { redirectTo?: string }) {
  const router = useRouter();
  const headingRef = React.useRef<HTMLHeadingElement>(null);

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [acceptedTerms, setAcceptedTerms] = React.useState(false);

  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const [verificationEmail, setVerificationEmail] = React.useState<string | null>(null);
  const [resending, setResending] = React.useState(false);
  const [resendStatus, setResendStatus] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (verificationEmail) {
      headingRef.current?.focus();
    }
  }, [verificationEmail]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setFormError(null);

    const parsed = registerSchema.safeParse({
      name,
      email,
      password,
      confirmPassword,
      acceptedTerms,
    });

    if (!parsed.success) {
      setFieldErrors(getFirstZodErrors(parsed.error.issues));
      return;
    }

    setFieldErrors({});
    setLoading(true);
    const result = await register({
      name: parsed.data.name,
      email: parsed.data.email,
      password: parsed.data.password,
      acceptedTerms: true,
    });
    setLoading(false);

    if (!result.ok) {
      setFormError(result.message);
      return;
    }

    if (result.data.status === "authenticated") {
      router.push(redirectTo);
      router.refresh();
      return;
    }

    setVerificationEmail(parsed.data.email);
  }

  async function handleResend() {
    if (!verificationEmail || resending) return;
    setResending(true);
    setResendStatus(null);
    setFormError(null);
    const result = await resendVerification(verificationEmail);
    setResending(false);

    if (!result.ok) {
      setFormError(result.message);
      return;
    }
    setResendStatus("Novo link de confirmação solicitado. Confira sua caixa de entrada e spam.");
  }

  const loginHref =
    redirectTo !== "/"
      ? `${AUTH_ROUTES.entrar}?callbackUrl=${encodeURIComponent(redirectTo)}`
      : AUTH_ROUTES.entrar;

  if (verificationEmail) {
    return (
      <section className="state-panel" aria-live="polite">
        <h2 ref={headingRef} tabIndex={-1}>
          Confirme seu e-mail
        </h2>
        <p>
          Enviamos um link de confirmação para <strong>{verificationEmail}</strong>.
          Abra sua caixa de entrada para ativar sua conta.
        </p>

        {formError ? <AuthAlert variant="error">{formError}</AuthAlert> : null}
        {resendStatus ? <AuthAlert variant="success">{resendStatus}</AuthAlert> : null}

        <div className="stack">
          <LiquidMetalButton
            type="button"
            variant="secondary"
            fullWidth
            onClick={handleResend}
            disabled={resending}
            className="text-sm font-semibold"
          >
            {resending ? "Reenviando..." : "Reenviar e-mail"}
          </LiquidMetalButton>
          <LiquidMetalButton
            variant="secondary"
            fullWidth
            asChild
            className="text-[13px] font-semibold"
          >
            <Link href={loginHref}>Voltar para entrar</Link>
          </LiquidMetalButton>
        </div>
      </section>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <DemoBanner />

      {formError ? <AuthAlert variant="error">{formError}</AuthAlert> : null}

      <TextField
        id="register-name"
        name="name"
        label="Nome ou pseudônimo"
        value={name}
        onChange={setName}
        placeholder="Como deseja aparecer"
        autoComplete="name"
        disabled={loading}
        error={fieldErrors.name}
      />

      <TextField
        id="register-email"
        name="email"
        label="E-mail"
        type="email"
        value={email}
        onChange={setEmail}
        placeholder="voce@exemplo.com"
        autoComplete="email"
        disabled={loading}
        error={fieldErrors.email}
      />

      <PasswordField
        id="register-password"
        name="password"
        label="Senha"
        value={password}
        onChange={setPassword}
        placeholder="Crie uma senha forte"
        autoComplete="new-password"
        disabled={loading}
        error={fieldErrors.password}
      >
        <PasswordRequirements password={password} />
      </PasswordField>

      <PasswordField
        id="register-confirm"
        name="confirmPassword"
        label="Confirmar senha"
        value={confirmPassword}
        onChange={setConfirmPassword}
        placeholder="Repita sua senha"
        autoComplete="new-password"
        disabled={loading}
        error={fieldErrors.confirmPassword}
      />

      <div className="check-row">
        <input
          id="register-terms"
          type="checkbox"
          checked={acceptedTerms}
          onChange={(event) => setAcceptedTerms(event.target.checked)}
          disabled={loading}
          aria-invalid={fieldErrors.acceptedTerms ? "true" : undefined}
          aria-describedby={fieldErrors.acceptedTerms ? "register-terms-error" : undefined}
        />
        <label htmlFor="register-terms">
          Concordo com os{" "}
          {LEGAL_LINKS.termsUrl ? (
            <Link href={LEGAL_LINKS.termsUrl} className="inline-link">
              Termos de Uso
            </Link>
          ) : (
            <span className="legal-text">Termos de Uso</span>
          )}{" "}
          e a{" "}
          {LEGAL_LINKS.privacyUrl ? (
            <Link href={LEGAL_LINKS.privacyUrl} className="inline-link">
              Política de Privacidade (LGPD)
            </Link>
          ) : (
            <span className="legal-text">Política de Privacidade (LGPD)</span>
          )}
          .
        </label>
      </div>

      {fieldErrors.acceptedTerms ? (
        <p id="register-terms-error" className="field-error" role="alert">
          <span>{fieldErrors.acceptedTerms}</span>
        </p>
      ) : null}

      <MercuryButton loading={loading} loadingLabel="Criando conta...">
        Criar conta
      </MercuryButton>

      <GoogleDividerAndButton
        href={getGoogleAuthUrl(redirectTo)}
        disabled={loading}
      />

      <p className="switch-line">
        <span>Já tem conta?</span>
        <Link href={loginHref} className="inline-link">
          Entrar
        </Link>
      </p>
    </form>
  );
}
