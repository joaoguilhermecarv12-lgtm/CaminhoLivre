import type { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Entrar | Caminho Livre" };

export default function EntrarPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-8">
      <div className="w-full max-w-[440px]">
        <header className="mb-6 flex flex-col items-center text-center">
          <Logo size={44} />
          <p
            className="mt-2 text-xl font-extrabold"
            style={{ fontFamily: "var(--font-heading)", color: "var(--primary)" }}
          >
            Caminho Livre
          </p>
          <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
            Acessibilidade urbana feita pela comunidade
          </p>
        </header>

        <section className="card p-6 sm:p-8" aria-labelledby="titulo-login">
          <h1 id="titulo-login" className="text-2xl font-extrabold">
            Entrar na sua conta
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
            Não tem conta?{" "}
            <a href="/cadastro" className="font-bold underline underline-offset-4" style={{ color: "var(--primary)" }}>
              Criar conta
            </a>
          </p>

          <LoginForm />
        </section>
      </div>
    </main>
  );
}
