"use client";

import * as React from "react";
import Link from "next/link";
import { resetPassword } from "@/lib/auth/auth-service";
import { AUTH_ROUTES } from "@/lib/auth/routes";
import { getFirstZodErrors, resetPasswordSchema } from "@/lib/auth/validation";
import {
  AuthAlert,
  DemoBanner,
  MercuryButton,
  PasswordField,
  PasswordRequirements,
} from "@/components/auth/fields";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

export function ResetPasswordForm() {
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const [token, setToken] = React.useState<string | null>(null);
  const [tokenChecked, setTokenChecked] = React.useState(false);

  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [invalidToken, setInvalidToken] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  // Lê o token de ?token= ou #token= no cliente e limpa a URL imediatamente.
  React.useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const rawToken = queryParams.get("token") ?? hashParams.get("token");

    if (queryParams.has("token") || hashParams.has("token")) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    if (rawToken && rawToken.trim().length > 0) {
      setToken(rawToken.trim());
    } else {
      setInvalidToken(true);
    }
    setTokenChecked(true);
  }, []);

  React.useEffect(() => {
    if (done || invalidToken) {
      headingRef.current?.focus();
    }
  }, [done, invalidToken]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) {
      setInvalidToken(true);
      return;
    }

    setFormError(null);
    const parsed = resetPasswordSchema.safeParse({ password, confirmPassword });
    if (!parsed.success) {
      setFieldErrors(getFirstZodErrors(parsed.error.issues));
      return;
    }

    setFieldErrors({});
    setLoading(true);
    const result = await resetPassword({
      token,
      password: parsed.data.password,
    });
    setLoading(false);

    if (!result.ok) {
      if (result.code === "TOKEN_INVALID") {
        setInvalidToken(true);
        return;
      }
      setFormError(result.message);
      return;
    }

    setDone(true);
  }

  if (!tokenChecked) {
    return (
      <section className="state-panel" aria-live="polite">
        <p className="muted">Validando link de recuperação...</p>
      </section>
    );
  }

  if (done) {
    return (
      <section className="state-panel" aria-live="polite">
        <h2 ref={headingRef} tabIndex={-1}>
          Senha atualizada
        </h2>
        <p>Sua nova senha foi salva. Você já pode entrar na sua conta.</p>

        <div className="submit-wrap" data-loading="false">
          <LiquidMetalButton
            fullWidth
            asChild
            className="text-[13px] font-bold uppercase tracking-[1.6px]"
          >
            <Link href={AUTH_ROUTES.entrar}>Entrar agora</Link>
          </LiquidMetalButton>
        </div>
      </section>
    );
  }

  if (invalidToken) {
    return (
      <section className="state-panel" aria-live="polite">
        <h2 ref={headingRef} tabIndex={-1}>
          Link inválido ou expirado
        </h2>
        <AuthAlert variant="error">
          Este link de recuperação não é mais válido. Solicite um novo link para redefinir sua senha.
        </AuthAlert>

        <div className="submit-wrap" data-loading="false">
          <LiquidMetalButton
            fullWidth
            asChild
            className="text-[13px] font-bold uppercase tracking-[1.6px]"
          >
            <Link href={AUTH_ROUTES.esqueciSenha}>Pedir novo link</Link>
          </LiquidMetalButton>
        </div>

        <p className="switch-line">
          <Link href={AUTH_ROUTES.entrar} className="inline-link">
            Voltar para entrar
          </Link>
        </p>
      </section>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <DemoBanner />

      {formError ? <AuthAlert variant="error">{formError}</AuthAlert> : null}

      <PasswordField
        id="reset-password"
        name="password"
        label="Nova senha"
        value={password}
        onChange={setPassword}
        placeholder="Crie uma nova senha forte"
        autoComplete="new-password"
        disabled={loading}
        error={fieldErrors.password}
      >
        <PasswordRequirements password={password} />
      </PasswordField>

      <PasswordField
        id="reset-confirm"
        name="confirmPassword"
        label="Confirmar nova senha"
        value={confirmPassword}
        onChange={setConfirmPassword}
        placeholder="Repita a nova senha"
        autoComplete="new-password"
        disabled={loading}
        error={fieldErrors.confirmPassword}
      />

      <MercuryButton loading={loading} loadingLabel="Salvando...">
        Salvar nova senha
      </MercuryButton>
    </form>
  );
}
