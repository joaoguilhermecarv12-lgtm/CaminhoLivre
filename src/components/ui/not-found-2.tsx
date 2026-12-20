import Link from "next/link";
import { Compass, Home, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AUTH_ROUTES } from "@/lib/auth/routes";

export function NotFound() {
  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-background px-6 py-16 text-foreground">
      <div className="w-full max-w-lg rounded-lg border border-border bg-card p-8 text-center sm:p-10">
        <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full border border-border bg-accent text-foreground">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>

        <p className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
          Erro 404
        </p>

        <h1 className="mt-2 text-5xl font-extrabold tracking-tight sm:text-6xl">
          Página não encontrada
        </h1>

        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          O endereço que você tentou acessar não existe ou foi movido. Volte para o início
          ou entre na sua conta para continuar.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild size="lg">
            <Link href={AUTH_ROUTES.home}>
              <Home className="h-4 w-4" aria-hidden="true" />
              Ir para o início
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href={AUTH_ROUTES.entrar}>
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Entrar na conta
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
