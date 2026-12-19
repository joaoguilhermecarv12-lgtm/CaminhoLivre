import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";
import { getSafeRedirect } from "@/lib/auth/safe-redirect";

export const metadata: Metadata = { title: "Entrar | Caminho Livre" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function EntrarPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const redirectTo = getSafeRedirect(params.callbackUrl ?? params.redirect);

  return (
    <AuthShell
      titleLines={["CAMINHO", "LIVRE"]}
      subtitle="Mapeamento colaborativo de ruas e trajetos acessíveis."
    >
      <LoginForm redirectTo={redirectTo} />
    </AuthShell>
  );
}
