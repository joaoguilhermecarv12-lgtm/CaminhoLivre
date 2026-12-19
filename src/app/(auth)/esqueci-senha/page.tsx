import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = { title: "Esqueci a senha | Caminho Livre" };

export default function EsqueciSenhaPage() {
  return (
    <AuthShell
      titleLines={["RECUPERAR", "SENHA"]}
      size="md"
      subtitle="Informe seu e-mail e enviaremos um link para criar uma nova senha."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
