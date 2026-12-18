import type { Metadata } from "next";
import LoginCaminhoLivre from "@/components/ui/caminho-livre-login";

export const metadata: Metadata = { title: "Entrar | Caminho Livre" };

export default function EntrarPage() {
  return <LoginCaminhoLivre />;
}
