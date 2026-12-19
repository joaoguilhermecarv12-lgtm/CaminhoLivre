"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AUTH_ROUTES } from "@/lib/auth/routes";
import { fieldErrorsFromZod, resetSchema } from "@/lib/auth/schemas";
import { AuthError, resetPassword } from "@/lib/auth/auth-service";
import { describeAuthError } from "@/lib/auth/messages";
import { useSingleFlight } from "@/hooks/use-single-flight";
import {
  Alert,
  LinkButton,
  PasswordField,
  PasswordRequirements,
  StatePanel,
  SubmitButton,
  focusFirstError,
} from "./fields";

type Phase = "checking" | "ready" | "invalid" | "done";
type FieldName = "password" | "confirm";

/** O token vem no link do e-mail: ?token=... ou #token=... */
function readResetToken(): string | null {
  const fromHash = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("token");
  const fromQuery = new URLSearchParams(window.location.search).get("token");
  const token = (fromHash ?? fromQuery ?? "").trim();
  return token.length > 0 && token.length <= 2048 ? token : null;
}

export function ResetPasswordForm() {
  const singleFlight = useSingleFlight();
  const tokenRef = useRef<string | null>(null);

  const [phase, setPhase] = useState<Phase>("checking");
  const [values, setValues] = useState({ password: "", confirm: "" });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [touchedConfirm, setTouchedConfirm] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // O ref sobrevive à remontagem do modo estrito: o token é lido uma vez e removido da URL
    const token = tokenRef.current ?? readResetToken();
    if (token) {
      tokenRef.current = token;
      // Tira o token da barra de endereço (histórico, capturas de tela, Referer)
      window.history.replaceState(null, "", window.location.pathname);
      setPhase("ready");
    } else {
      setPhase("invalid");
    }
  }, []);

  function update(field: FieldName, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined, ...(field === "password" ? { confirm: undefined } : {}) }));
  }

  const mismatch = values.confirm.length > 0 && values.confirm !== values.password;
  const confirmError = errors.confirm ?? (touchedConfirm && mismatch ? "As senhas não são iguais." : undefined);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void singleFlight(async () => {
      setFormError(null);
      const token = tokenRef.current;
      if (!token) {
        setPhase("invalid");
        return;
      }

      const parsed = resetSchema.safeParse(values);
      if (!parsed.success) {
        const fieldErrors = fieldErrorsFromZod<FieldName>(parsed.error);
        setErrors(fieldErrors);
        setTouchedConfirm(true);
        focusFirstError([["password", "redefinir-senha"], ["confirm", "redefinir-confirmar"]], fieldErrors);
        return;
      }

      setErrors({});
      setLoading(true);
      try {
        await resetPassword({ token, password: parsed.data.password });
        tokenRef.current = null;
        setPhase("done");
      } catch (error) {
        if (error instanceof AuthError && error.code === "TOKEN_INVALID") {
          tokenRef.current = null;
          setPhase("invalid");
        } else if (error instanceof AuthError && error.code === "WEAK_PASSWORD") {
          setErrors({ password: describeAuthError(error) });
          document.getElementById("redefinir-senha")?.focus();
        } else {
          setFormError(describeAuthError(error));
        }
      } finally {
        setLoading(false);
      }
    });
  }

  if (phase === "checking") {
    return (
      <p role="status" className="muted">
        Verificando o link…
      </p>
    );
  }

  if (phase === "invalid") {
    return (
      <>
        <StatePanel title="Link inválido ou expirado">
          <p>
            Por segurança, os links de recuperação funcionam por tempo limitado e apenas uma vez.
            Peça um novo link para continuar.
          </p>
          <LinkButton href={AUTH_ROUTES.esqueciSenha}>Solicitar novo link</LinkButton>
        </StatePanel>

        <p className="switch-line">
          <Link href={AUTH_ROUTES.entrar} className="inline-link">
            Voltar para o login
          </Link>
        </p>
      </>
    );
  }

  if (phase === "done") {
    return (
      <StatePanel title="Senha redefinida">
        <p>Tudo certo! Sua senha foi alterada. Use a nova senha para entrar na sua conta.</p>
        <LinkButton href={AUTH_ROUTES.entrar}>Ir para o login</LinkButton>
      </StatePanel>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate aria-busy={loading}>
        {formError && <Alert variant="error">{formError}</Alert>}

        <PasswordField
          id="redefinir-senha"
          label="Nova senha"
          name="password"
          autoComplete="new-password"
          placeholder="Crie a nova senha"
          required
          value={values.password}
          onChange={(e) => update("password", e.target.value)}
          error={errors.password}
          hint={<PasswordRequirements value={values.password} />}
          disabled={loading}
        />

        <PasswordField
          id="redefinir-confirmar"
          label="Confirmar nova senha"
          name="confirm"
          autoComplete="new-password"
          placeholder="Repita a nova senha"
          required
          value={values.confirm}
          onChange={(e) => update("confirm", e.target.value)}
          onBlur={() => setTouchedConfirm(true)}
          error={confirmError}
          disabled={loading}
        />

        <SubmitButton loading={loading} loadingLabel="Salvando…">
          Redefinir senha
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
