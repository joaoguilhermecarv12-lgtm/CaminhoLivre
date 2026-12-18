import { redirect } from "next/navigation";

// Provisório: enquanto o mapa não existe, abrir direto o login.
export default function Home() {
  redirect("/entrar");
}
