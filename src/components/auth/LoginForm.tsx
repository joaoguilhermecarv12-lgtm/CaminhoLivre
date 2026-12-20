"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Map as MapIcon } from "lucide-react";
import {
  getGoogleAuthUrl,
  login,
  resendVerification,
} from "@/lib/auth/auth-service";
import { AUTH_ROUTES } from "@/lib/auth/routes";
import { getFirstZodErrors, loginSchema } from "@/lib/auth/validation";
import {
  AuthAlert,
  DemoBanner,
  GoogleDividerAndButton,
  MercuryButton,
  PasswordField,
  TextField,
} from "@/components/auth/fields";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

export function LoginForm({ redirectTo = "/" }: { redirectTo?: string }) {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [unverifiedEmail, setUnverifiedEmail] = React.useState<string | null>(null);
  const [resendMessage, setResendMessage] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [resending, setResending] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setFormError(null);
    setResendMessage(null);
    setUnverifiedEmail(null);

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setFieldErrors(getFirstZodErrors(parsed.error.issues));
      return;
    }

    setFieldErrors({});
    setLoading(true);
    const result = await login(parsed.data);
    setLoading(false);

    if (!result.ok) {
      setFormError(result.message);
      if (result.code === "EMAIL_NOT_VERIFIED") {
        setUnverifiedEmail(parsed.data.email);
      }
      return;
    }

    router.push(redirectTo);
    router.refresh();
  }

  async function handleResend() {
    if (!unverifiedEmail || resending) return;
    setResending(true);
    setResendMessage(null);
    setFormError(null);
    const result = await resendVerification(unverifiedEmail);
    setResending(false);

    if (!result.ok) {
      setFormError(result.message);
      return;
    }
    setResendMessage(
      "Se o e-mail ainda não foi confirmado, enviamos um novo link de confirmação."
    );
  }

  const registerHref =
    redirectTo !== "/"
      ? `${AUTH_ROUTES.cadastro}?callbackUrl=${encodeURIComponent(redirectTo)}`
      : AUTH_ROUTES.cadastro;

  return (
    <form onSubmit={handleSubmit} noValidate>
      <DemoBanner />

      {formError ? <AuthAlert variant="error">{formError}</AuthAlert> : null}
      {resendMessage ? <AuthAlert variant="success">{resendMessage}</AuthAlert> : null}

      {unverifiedEmail ? (
        <div className="mb-4">
          <LiquidMetalButton
            type="button"
            variant="secondary"
            fullWidth
            onClick={handleResend}
            disabled={resending}
            className="text-sm font-semibold"
          >
            {resending ? "Reenviando..." : "Reenviar e-mail de confirmação"}
          </LiquidMetalButton>
        </div>
      ) : null}

      <TextField
        id="login-email"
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
        id="login-password"
        name="password"
        label="Senha"
        value={password}
        onChange={setPassword}
        placeholder="Sua senha"
        autoComplete="current-password"
        disabled={loading}
        error={fieldErrors.password}
      />

      <div className="field-link">
        <Link href={AUTH_ROUTES.esqueciSenha} className="text-link">
          Esqueci minha senha
        </Link>
      </div>

      <MercuryButton loading={loading} loadingLabel="Entrando...">
        Entrar
      </MercuryButton>

      <GoogleDividerAndButton
        href={getGoogleAuthUrl(redirectTo)}
        disabled={loading}
      />

      <div className="stack" style={{ marginTop: 12 }}>
        <LiquidMetalButton
          variant="secondary"
          fullWidth
          asChild
          className="text-[13px] font-semibold"
        >
          <Link href={AUTH_ROUTES.home}>
            <MapIcon size={16} aria-hidden="true" />
            <span>Explorar o mapa sem entrar</span>
          </Link>
        </LiquidMetalButton>
      </div>

      <p className="switch-line">
        <span>Não tem conta?</span>
        <Link href={registerHref} className="inline-link">
          Criar conta
        </Link>
      </p>
    </form>
  );
}
