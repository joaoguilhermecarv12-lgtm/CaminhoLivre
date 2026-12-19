import type { Metadata } from "next";
import { NotFound } from "@/components/ui/not-found-2";

export const metadata: Metadata = {
  title: "Página não encontrada | Caminho Livre",
};

export default function NotFoundPage() {
  return <NotFound />;
}
