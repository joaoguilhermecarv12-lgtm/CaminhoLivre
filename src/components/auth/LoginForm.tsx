"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { z } from "zod";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2, Map } from "lucide-react";

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Informe seu e-mail.")
    .email("Digite um e-mail válido, como nome@exemplo.com."),
  password: z
    .string()
    .min(1, "Informe sua senha.")
    .min(8, "A senha deve ter pelo menos 8 caracteres."),
});

type FieldErrors = Partial<Record<"email" | "password", string>>;
type Status = "idle" | "loading" | "success";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="field-error">
      <AlertCircle size={18} aria-hidden="true" className="mt-px shrink-0" />
      <span>{message}</span>
    </p>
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

export function LoginForm() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [showPassword, setShowPassword] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const loading = status === "loading";

  function update(field: "email" | "password", value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    setFormError(null);
    setStatus("idle");

    const parsed = loginSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as "email" | "password";
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      (fieldErrors.email ? emailRef : passwordRef).current?.focus();
      return;
    }

    setErrors({});
    setStatus("loading");

    // TODO: integrar com API de autenticação
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (parsed.data.email.toLowerCase() === "erro@teste.com") {
      setStatus("idle");
      setFormError("E-mail ou senha incorretos. Confira seus dados e tente novamente.");
      return;
    }

    setStatus("success");
  }

  function handleGoogle() {
    // TODO: conectar auth real
    setFormError(null);
    setStatus("success");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5" aria-busy={loading}>
      {formError && (
        <div role="alert" className="alert alert-error">
          <AlertCircle size={20} aria-hidden="true" className="shrink-0" />
          <p>{formError}</p>
        </div>
      )}

      {/* Região sempre presente para leitores de tela anunciarem o sucesso */}
      <div aria-live="polite">
        {status === "success" && (
          <div className="alert alert-success">
            <CheckCircle2 size={20} aria-hidden="true" className="shrink-0" />
            <p>Tudo certo! Você entrou na sua conta.</p>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="email" className="label">E-mail</label>
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          className="input"
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-erro" : undefined}
          disabled={loading}
        />
        <FieldError id="email-erro" message={errors.email} />
      </div>

      <div>
        <label htmlFor="senha" className="label">Senha</label>
        <div className="relative">
          <input
            ref={passwordRef}
            id="senha"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            className="input pr-12"
            value={values.password}
            onChange={(e) => update("password", e.target.value)}
            aria-invalid={errors.password ? true : undefined}
            aria-describedby={errors.password ? "senha-erro" : undefined}
            disabled={loading}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            aria-pressed={showPassword}
            className="absolute right-0 top-0 flex h-full w-12 items-center justify-center rounded-[var(--radius)]"
            style={{ color: "var(--text-muted)" }}
          >
            {showPassword ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
          </button>
        </div>
        <FieldError id="senha-erro" message={errors.password} />

        <div className="mt-1 text-right">
          <Link href="/recuperar-senha" className="link">
            Esqueci minha senha
          </Link>
        </div>
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? (
          <>
            <Loader2 size={20} className="animate-spin" aria-hidden="true" />
            Entrando…
          </>
        ) : (
          "Entrar"
        )}
      </button>

      <div className="flex items-center gap-3" role="separator" aria-orientation="horizontal">
        <span className="h-px flex-1" style={{ background: "var(--border)" }} />
        <span className="text-sm" style={{ color: "var(--text-muted)" }}>ou</span>
        <span className="h-px flex-1" style={{ background: "var(--border)" }} />
      </div>

      <button type="button" className="btn btn-secondary" onClick={handleGoogle} disabled={loading}>
        <GoogleIcon />
        Continuar com Google
      </button>

      <div className="flex justify-center pt-1">
        <Link href="/" className="link">
          <Map size={18} aria-hidden="true" />
          Explorar o mapa sem entrar
        </Link>
      </div>
    </form>
  );
}
