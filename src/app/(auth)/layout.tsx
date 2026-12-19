import { AuthBackdrop } from "@/components/auth/AuthBackdrop";

// Fundo compartilhado: permanece montado ao navegar entre entrar / cadastro / esqueci-senha / redefinir-senha.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <AuthBackdrop>{children}</AuthBackdrop>;
}
