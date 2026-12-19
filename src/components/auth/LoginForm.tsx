"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Map } from "lucide-react";
import { AUTH_GOOGLE } from "@/lib/auth/config";
import { AUTH_ROUTES, withCallback } from "@/lib/auth/routes";
import { fieldErrorsFromZod, loginSchema } from "@/lib/auth/schemas";
import { login, startGoogleLogin } from "@/lib/auth/auth-service";
import { describeAuthError } from "@/lib/auth/messages";
import { useSingleFlight } from "@/hooks/use-single-flight";
import {
  Alert,
  Divider,
  GoogleButton,
  LiveStatus,
  PasswordField,
  SubmitButton,
  TextField,
  focusFirstError,
} from "./fields";

type FieldName = "email" | "password";
type Status = "idle" | "loading" | "success";

export function LoginForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const singleFlight = useSingleFlight();

  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  const loading = status === "loading";

  // Depois do sucesso, segue para o destino (já validado como rota interna)
  useEffect(() => {
    if (status !== "success") return;
    const id = setTimeout(() => {
      router.replace(redirectTo);
      router.refresh();
    }, 900);
    return () => clearTimeout(id);
  }, [status, redirectTo, router]);

  function update(field: FieldName, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void singleFlight(async () => {
      setFormError(null);
      setStatus("idle");

      const parsed = loginSchema.safeParse(values);
      if (!parsed.success) {
        const fieldErrors = fieldErrorsFromZod<FieldName>(parsed.error);
        setErrors(fieldErrors);
        focusFirstError([["email", "login-email"], ["password", "login-senha"]], fieldErrors);
        return;
      }

      setErrors({});
      setStatus("loading");
      try {
        await login(parsed.data);
        setStatus("success");
      } catch (error) {
        setStatus("idle");
        setFormError(describeAuthError(error));
      }
    });
  }

  function handleGoogle() {
    void singleFlight(async () => {
      setFormError(null);
      setStatus("loading");
      try {
        const result = await startGoogleLogin(redirectTo);
        // "redirected": o navegador vai para o Google; mantém o carregamento
        if (result === "authenticated") setStatus("success");
      } catch (error) {
        setStatus("idle");
        setFormError(describeAuthError(error));
      }
    });
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate aria-busy={loading}>
        {formError && <Alert variant="error">{formError}</Alert>}
        <LiveStatus>
          {status === "success" && <Alert variant="success">Tudo certo! Você entrou na sua conta.</Alert>}
        </LiveStatus>

        <TextField
          id="login-email"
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
          id="login-senha"
          label="Senha"
          name="password"
          autoComplete="current-password"
          placeholder="Digite sua senha"
          required
          value={values.password}
          onChange={(e) => update("password", e.target.value)}
          error={errors.password}
          disabled={loading}
        />

        <div className="field-link">
          <Link href={withCallback(AUTH_ROUTES.esqueciSenha, redirectTo)} className="text-link">
            Esqueci minha senha
          </Link>
        </div>

        <SubmitButton loading={loading} loadingLabel="Entrando…">
          Entrar
        </SubmitButton>

        {AUTH_GOOGLE && (
          <>
            <Divider />
            <GoogleButton onClick={handleGoogle} disabled={loading} />
          </>
        )}
      </form>

      <p className="switch-line">
        Não tem conta?{" "}
        <Link href={withCallback(AUTH_ROUTES.cadastro, redirectTo)} className="inline-link">
          Criar conta
        </Link>
      </p>

      <Link href={AUTH_ROUTES.home} className="explore-link">
        <Map size={18} aria-hidden="true" />
        Explorar o mapa sem entrar
      </Link>
    </>
  );
}
