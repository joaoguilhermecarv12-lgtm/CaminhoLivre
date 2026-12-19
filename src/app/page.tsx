import type { Metadata } from "next";
import Link from "next/link";
import { AuthBackdrop } from "@/components/auth/AuthBackdrop";
import { AuthShell } from "@/components/auth/AuthShell";
import { AUTH_ROUTES } from "@/lib/auth/routes";

export const metadata: Metadata = { title: "Caminho Livre" };

// TEMPORÁRIO: substitua este arquivo pela página inicial com o mapa.
// Existe só para "/" não redirecionar de volta ao login (o que criaria um loop).
export default function Home() {
  return (
    <AuthBackdrop>
      <AuthShell
        titleLines={["MAPA EM", "BREVE"]}
        size="md"
        subtitle="O mapa colaborativo de acessibilidade urbana ainda está em desenvolvimento."
      >
        <div className="stack">
          <Link href={AUTH_ROUTES.entrar} className="btn-outline">
            Entrar
          </Link>
          <Link href={AUTH_ROUTES.cadastro} className="btn-outline">
            Criar conta
          </Link>
        </div>
      </AuthShell>
    </AuthBackdrop>
  );
}
