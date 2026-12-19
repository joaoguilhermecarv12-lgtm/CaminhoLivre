import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { getSafeRedirect } from "@/lib/auth/safe-redirect";

export const metadata: Metadata = { title: "Criar conta | Caminho Livre" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function CadastroPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const redirectTo = getSafeRedirect(params.callbackUrl ?? params.redirect);

  return (
    <AuthShell
      titleLines={["CRIAR", "CONTA"]}
      subtitle="Ajude a mapear ruas e trajetos acessíveis na sua cidade."
    >
      <RegisterForm redirectTo={redirectTo} />
    </AuthShell>
  );
}
