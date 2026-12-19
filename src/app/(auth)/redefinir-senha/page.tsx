import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Redefinir senha | Caminho Livre",
  // A URL traz o token de recuperação: não vazar por Referer nem indexar
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

export default function RedefinirSenhaPage() {
  return (
    <AuthShell titleLines={["NOVA", "SENHA"]} subtitle="Crie uma nova senha para a sua conta.">
      <ResetPasswordForm />
    </AuthShell>
  );
}
