import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Atkinson_Hyperlegible,
  Inter,
  Space_Mono,
} from "next/font/google";
import "./globals.css";

const heading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const body = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
  display: "swap",
});

// Fontes do componente Neural Access (mesmos pesos do @import original)
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "800"],
  variable: "--font-inter",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Caminho Livre",
  description: "Acessibilidade urbana feita pela comunidade",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${heading.variable} ${body.variable} ${inter.variable} ${spaceMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
