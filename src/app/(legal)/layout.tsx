import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "./legal.module.css";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link href="/" className={styles.back}><ArrowLeft size={16} aria-hidden="true" /> Voltar ao início</Link>
        <div className={styles.panel}>
          {children}
          <nav className={styles.links} aria-label="Documentos legais">
            <Link href="/termos">Termos de uso</Link>
            <Link href="/privacidade">Privacidade</Link>
          </nav>
        </div>
      </div>
    </main>
  );
}
