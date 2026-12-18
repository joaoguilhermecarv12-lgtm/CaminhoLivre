import type { Metadata } from "next";
import MercuryLogin from "@/components/ui/neural-access-login";

export const metadata: Metadata = { title: "Entrar | Caminho Livre" };

export default function EntrarPage() {
  return <MercuryLogin />;
}
