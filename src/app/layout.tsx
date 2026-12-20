import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AppearanceProvider, GlobalAppearanceControls } from "@/components/AppearanceControls";

const heading = localFont({
  src: "./fonts/jakarta.woff2", variable: "--font-heading", display: "swap",
  weight: "200 800",
});
const body = localFont({
  src: [
    { path: "./fonts/atkinson-regular.woff2", weight: "400" },
    { path: "./fonts/atkinson-bold.woff2", weight: "700" },
  ],
  variable: "--font-body", display: "swap",
});
const spaceMono = localFont({
  src: "./fonts/space-mono.woff2", variable: "--font-space-mono", display: "swap",
});

export const metadata: Metadata = {
  title: "Caminho Livre",
  description: "Acessibilidade urbana feita pela comunidade",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${heading.variable} ${body.variable} ${spaceMono.variable}`}
    >
      <body><AppearanceProvider><GlobalAppearanceControls />{children}</AppearanceProvider></body>
    </html>
  );
}
