"use client";

import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { z } from "zod";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Map,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/Logo";

/**
 * Tela de login do Caminho Livre (base visual: Mercury Login, 21st.dev).
 * Estilos em src/app/globals.css (seção "Login Caminho Livre"),
 * escopados em `.mercury-wrapper` para não vazar para o resto do app.
 */

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Informe seu e-mail.")
    .email("Digite um e-mail válido, como nome@exemplo.com."),
  password: z.string().min(1, "Informe sua senha."),
});

type FieldName = "email" | "password";
type FieldErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "loading" | "success";

type BlobData = {
  size: number;
  left: number;
  top: number;
  animationDelay: number;
  animationDuration: number;
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="field-error">
      <AlertCircle size={18} aria-hidden="true" className="icon" />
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

export const Component: React.FC<{ className?: string }> = ({ className }) => {
  /* ---------- Blobs e parallax ---------- */

  // Valores aleatórios gerados só no cliente, depois da montagem
  // (Math.random() no render causa erro de hidratação).
  const [blobsData, setBlobsData] = useState<BlobData[]>([]);

  useEffect(() => {
    setBlobsData(
      Array.from({ length: 6 }).map(() => ({
        size: Math.random() * 200 + 150,
        left: Math.random() * 80 + 10,
        top: Math.random() * 80 + 10,
        animationDelay: Math.random() * -20,
        animationDuration: Math.random() * 15 + 15,
      }))
    );
  }, []);

  const blobRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;

      blobRefs.current.forEach((blob, index) => {
        if (blob) {
          const speed = (index + 1) * 20;
          // Margens para não sobrescrever o transform da animação CSS
          blob.style.marginLeft = `${x * speed}px`;
          blob.style.marginTop = `${y * speed}px`;
        }
      });
    };

    let attached = false;
    const sync = () => {
      if (reduceMotion.matches) {
        if (attached) {
          document.removeEventListener("mousemove", handleMouseMove);
          attached = false;
        }
        blobRefs.current.forEach((blob) => {
          if (blob) {
            blob.style.marginLeft = "";
            blob.style.marginTop = "";
          }
        });
      } else if (!attached) {
        document.addEventListener("mousemove", handleMouseMove);
        attached = true;
      }
    };

    sync();
    reduceMotion.addEventListener("change", sync);
    return () => {
      reduceMotion.removeEventListener("change", sync);
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  /* ---------- Formulário (simulado, sem backend) ---------- */

  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [showPassword, setShowPassword] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const loading = status === "loading";

  function update(field: FieldName, value: string) {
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
        const key = issue.path[0] as FieldName;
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
    <div className={cn("mercury-wrapper", className)}>
      <svg className="svg-filter-hidden" aria-hidden="true" focusable="false">
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <div className="stage" id="stage" aria-hidden="true">
        {blobsData.map((data, index) => (
          <div
            key={index}
            ref={(el) => {
              blobRefs.current[index] = el;
            }}
            className="blob animate-float"
            style={{
              width: `${data.size}px`,
              height: `${data.size}px`,
              left: `${data.left}%`,
              top: `${data.top}%`,
              animationDelay: `${data.animationDelay}s`,
              animationDuration: `${data.animationDuration}s`,
            }}
          />
        ))}
      </div>

      <main className="auth-container">
        <header className="header">
          <div className="brand-row">
            <Logo size={28} color="#7fd1de" />
            <span className="brand-id">Acessibilidade urbana</span>
          </div>
          <h1>
            CAMINHO
            <br />
            LIVRE
          </h1>
          <p className="subtitle">Mapeamento colaborativo de ruas e trajetos acessíveis.</p>
        </header>

        <form onSubmit={handleSubmit} noValidate aria-busy={loading}>
          {formError && (
            <div role="alert" className="alert alert-error">
              <AlertCircle size={20} aria-hidden="true" className="icon" />
              <p>{formError}</p>
            </div>
          )}

          {/* Região sempre presente para leitores de tela anunciarem o sucesso */}
          <div aria-live="polite">
            {status === "success" && (
              <div className="alert alert-success">
                <CheckCircle2 size={20} aria-hidden="true" className="icon" />
                <p>Tudo certo! Você entrou na sua conta.</p>
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="login-email">E-mail</label>
            <div className="input-wrap">
              <input
                ref={emailRef}
                id="login-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="voce@exemplo.com"
                required
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "login-email-erro" : undefined}
                disabled={loading}
              />
              <div className="input-glow"></div>
            </div>
            <FieldError id="login-email-erro" message={errors.email} />
          </div>

          <div className="form-group">
            <label htmlFor="login-senha">Senha</label>
            <div className="input-wrap">
              <input
                ref={passwordRef}
                id="login-senha"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Digite sua senha"
                required
                className="has-toggle"
                value={values.password}
                onChange={(e) => update("password", e.target.value)}
                aria-invalid={errors.password ? true : undefined}
                aria-describedby={errors.password ? "login-senha-erro" : undefined}
                disabled={loading}
              />
              <div className="input-glow"></div>
              <button
                type="button"
                className="toggle-senha"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                aria-pressed={showPassword}
              >
                {showPassword ? (
                  <EyeOff size={20} aria-hidden="true" />
                ) : (
                  <Eye size={20} aria-hidden="true" />
                )}
              </button>
            </div>
            <FieldError id="login-senha-erro" message={errors.password} />
          </div>

          <div className="submit-wrap" data-loading={loading}>
            <div className="mercury-drop"></div>
            <button type="submit" className="btn-base" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" aria-hidden="true" />
                  Entrando…
                </>
              ) : (
                "Entrar"
              )}
            </button>
          </div>

          <div className="divider" role="separator" aria-orientation="horizontal">
            <span className="line" />
            <span className="text">ou</span>
            <span className="line" />
          </div>

          <button type="button" className="btn-google" onClick={handleGoogle} disabled={loading}>
            <GoogleIcon />
            Continuar com Google
          </button>
        </form>

        <footer className="footer-nav">
          <Link href="/recuperar-senha">Esqueci minha senha</Link>
          <Link href="/cadastro">Criar conta</Link>
        </footer>

        <Link href="/" className="explore-link">
          <Map size={18} aria-hidden="true" />
          Explorar o mapa sem entrar
        </Link>
      </main>
    </div>
  );
};

export default Component;
