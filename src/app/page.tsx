import type { Metadata } from "next";
import Link from "next/link";
import { AuthBackdrop } from "@/components/auth/AuthBackdrop";
import { AuthShell } from "@/components/auth/AuthShell";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";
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
          <LiquidMetalButton
            variant="secondary"
            fullWidth
            asChild
            className="text-sm font-semibold"
          >
            <Link href={AUTH_ROUTES.entrar}>Entrar</Link>
          </LiquidMetalButton>
          <LiquidMetalButton
            variant="secondary"
            fullWidth
            asChild
            className="text-sm font-semibold"
          >
            <Link href={AUTH_ROUTES.cadastro}>Criar conta</Link>
          </LiquidMetalButton>
          <Link href="/sobre" className="btn-outline">
            Conheça o Caminho Livre
          </Link>
        </div>
      </AuthShell>
    </AuthBackdrop>
  );
}
