"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AUTH_GOOGLE } from "@/lib/auth/config";
import { AUTH_ROUTES, withCallback } from "@/lib/auth/routes";
import { fieldErrorsFromZod, registerSchema } from "@/lib/auth/schemas";
import { AuthError, register, resendVerification, startGoogleLogin } from "@/lib/auth/auth-service";
import { describeAuthError } from "@/lib/auth/messages";
import { LEGAL_ROUTES } from "@/lib/legal";
import { useCooldown } from "@/hooks/use-cooldown";
import { useSingleFlight } from "@/hooks/use-single-flight";
import {
  Alert,
  Divider,
  FieldError,
  GoogleButton,
  LiveStatus,
  PasswordField,
  PasswordRequirements,
  StatePanel,
  SubmitButton,
  TextField,
  focusFirstError,
} from "./fields";

type FieldName = "name" | "email" | "password" | "confirm" | "terms";
type Status = "idle" | "loading" | "success";

const RESEND_COOLDOWN_SECONDS = 60;

function LegalLink({ href, children }: { href: string | null; children: React.ReactNode }) {
  if (!href) return <span className="legal-text">{children}</span>;
  return (
    <Link href={href} className="inline-link" target="_blank" rel="noopener">
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </Link>
  );
}

export function RegisterForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const singleFlight = useSingleFlight();
  const cooldown = useCooldown();

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    terms: false,
  });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [touchedConfirm, setTouchedConfirm] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [phase, setPhase] = useState<"form" | "verify">("form");
  const [resendNotice, setResendNotice] = useState<string | null>(null);
  const [resendError, setResendError] = useState<string | null>(null);
  const [resending, setResending] = useState(false);

  const loading = status === "loading";

  useEffect(() => {
    if (status !== "success") return;
    const id = setTimeout(() => {
      router.replace(redirectTo);
      router.refresh();
    }, 900);
    return () => clearTimeout(id);
  }, [status, redirectTo, router]);

  function update<K extends FieldName>(field: K, value: (typeof values)[K]) {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined, ...(field === "password" ? { confirm: undefined } : {}) }));
  }

  const mismatch = values.confirm.length > 0 && values.confirm !== values.password;
  const confirmError = errors.confirm ?? (touchedConfirm && mismatch ? "As senhas não são iguais." : undefined);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void singleFlight(async () => {
      setFormError(null);
      setStatus("idle");

      const parsed = registerSchema.safeParse(values);
      if (!parsed.success) {
        const fieldErrors = fieldErrorsFromZod<FieldName>(parsed.error);
        setErrors(fieldErrors);
        setTouchedConfirm(true);
        focusFirstError(
          [
            ["name", "cadastro-nome"],
            ["email", "cadastro-email"],
            ["password", "cadastro-senha"],
            ["confirm", "cadastro-confirmar"],
            ["terms", "cadastro-termos"],
          ],
          fieldErrors
        );
        return;
      }

      setErrors({});
      setStatus("loading");
      try {
        const result = await register({
          name: parsed.data.name,
          email: parsed.data.email,
          password: parsed.data.password,
          acceptedTerms: true,
        });
        if (result.status === "authenticated") {
          setStatus("success");
        } else {
          setStatus("idle");
          setPhase("verify");
          cooldown.start(RESEND_COOLDOWN_SECONDS);
        }
      } catch (error) {
        setStatus("idle");
        if (error instanceof AuthError && error.code === "EMAIL_ALREADY_REGISTERED") {
          setErrors({ email: describeAuthError(error) });
          document.getElementById("cadastro-email")?.focus();
        } else if (error instanceof AuthError && error.code === "WEAK_PASSWORD") {
          setErrors({ password: describeAuthError(error) });
          document.getElementById("cadastro-senha")?.focus();
        } else {
          setFormError(describeAuthError(error));
        }
      }
    });
  }

  function handleGoogle() {
    void singleFlight(async () => {
      setFormError(null);
      setStatus("loading");
      try {
        const result = await startGoogleLogin(redirectTo);
        if (result === "authenticated") setStatus("success");
      } catch (error) {
        setStatus("idle");
        setFormError(describeAuthError(error));
      }
    });
  }

  async function handleResend() {
    if (resending || cooldown.remaining > 0) return;
    setResending(true);
    setResendNotice(null);
    setResendError(null);
    try {
      await resendVerification(values.email.trim());
      setResendNotice("Enviamos o e-mail novamente.");
      cooldown.start(RESEND_COOLDOWN_SECONDS);
    } catch (error) {
      if (error instanceof AuthError && error.code === "RATE_LIMITED") {
        cooldown.start(error.retryAfter ?? RESEND_COOLDOWN_SECONDS);
      }
      setResendError(describeAuthError(error));
    } finally {
      setResending(false);
    }
  }

  if (phase === "verify") {
    return (
      <>
        <StatePanel title="Verifique seu e-mail">
          <p>
            Enviamos um link de confirmação para <strong>{values.email.trim()}</strong>. Abra o
            e-mail e clique no link para ativar sua conta.
          </p>
          <p className="muted">Não encontrou? Confira também a caixa de spam.</p>
          <LiveStatus>{resendNotice && <Alert variant="success">{resendNotice}</Alert>}</LiveStatus>
          {resendError && <Alert variant="error">{resendError}</Alert>}
          <button
            type="button"
            className="btn-outline"
            onClick={handleResend}
            disabled={resending || cooldown.remaining > 0}
          >
            {resending
              ? "Reenviando…"
              : cooldown.remaining > 0
                ? `Reenviar e-mail em ${cooldown.remaining}s`
                : "Reenviar e-mail"}
          </button>
        </StatePanel>

        <p className="switch-line">
          <Link href={withCallback(AUTH_ROUTES.entrar, redirectTo)} className="inline-link">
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
        <LiveStatus>
          {status === "success" && <Alert variant="success">Conta criada! Você já está dentro.</Alert>}
        </LiveStatus>

        <TextField
          id="cadastro-nome"
          label="Nome completo"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Como você se chama"
          required
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          error={errors.name}
          disabled={loading}
        />

        <TextField
          id="cadastro-email"
          label="E-mail"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          required
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          error={errors.email}
          disabled={loading}
        />

        <PasswordField
          id="cadastro-senha"
          label="Senha"
          name="password"
          autoComplete="new-password"
          placeholder="Crie uma senha"
          required
          value={values.password}
          onChange={(e) => update("password", e.target.value)}
          error={errors.password}
          hint={<PasswordRequirements value={values.password} />}
          disabled={loading}
        />

        <PasswordField
          id="cadastro-confirmar"
          label="Confirmar senha"
          name="confirm"
          autoComplete="new-password"
          placeholder="Repita a senha"
          required
          value={values.confirm}
          onChange={(e) => update("confirm", e.target.value)}
          onBlur={() => setTouchedConfirm(true)}
          error={confirmError}
          disabled={loading}
        />

        <div className="check-row">
          <input
            id="cadastro-termos"
            type="checkbox"
            checked={values.terms}
            onChange={(e) => update("terms", e.target.checked)}
            aria-invalid={errors.terms ? true : undefined}
            aria-describedby={errors.terms ? "cadastro-termos-erro" : undefined}
            required
            disabled={loading}
          />
          <label htmlFor="cadastro-termos">
            Li e concordo com os <LegalLink href={LEGAL_ROUTES.termos}>Termos de Uso</LegalLink> e com
            a <LegalLink href={LEGAL_ROUTES.privacidade}>Política de Privacidade</LegalLink>.
          </label>
        </div>
        <FieldError id="cadastro-termos-erro" message={errors.terms} />

        <SubmitButton loading={loading} loadingLabel="Criando conta…">
          Criar conta
        </SubmitButton>

        {AUTH_GOOGLE && (
          <>
            <Divider />
            <GoogleButton onClick={handleGoogle} disabled={loading} />
          </>
        )}
      </form>

      <p className="switch-line">
        Já tem uma conta?{" "}
        <Link href={withCallback(AUTH_ROUTES.entrar, redirectTo)} className="inline-link">
          Entrar
        </Link>
      </p>
    </>
  );
}
