"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type BlobData = {
  size: number;
  left: number;
  top: number;
  animationDelay: number;
  animationDuration: number;
};

/**
 * Tela de login do Caminho Livre (base visual: Mercury Login, 21st.dev).
 * Estilos em src/app/globals.css (seção "Login Caminho Livre"),
 * escopados em `.mercury-wrapper` para não vazar para o resto do app.
 */
export const Component: React.FC<{ className?: string }> = ({ className }) => {
  // Valores aleatórios gerados só no cliente, depois da montagem.
  // (Com useMemo + Math.random() o HTML do servidor difere do cliente e causa erro de hidratação.)
  const [blobsData, setBlobsData] = useState<BlobData[]>([]);

  useEffect(() => {
    setBlobsData(
      Array.from({ length: 6 }).map(() => ({
        size: Math.random() * 200 + 150,
        left: Math.random() * 80 + 10,
        top: Math.random() * 80 + 10,
        animationDelay: Math.random() * -20,
        animationDuration: Math.random() * 15 + 15,
      }))
    );
  }, []);

  // Referências dos blobs para atualizar o parallax sem re-renderizar
  const blobRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;

      // Parallax sutil em cada blob
      blobRefs.current.forEach((blob, index) => {
        if (blob) {
          const speed = (index + 1) * 20;
          // Margens para não sobrescrever o transform da animação CSS
          blob.style.marginLeft = `${x * speed}px`;
          blob.style.marginTop = `${y * speed}px`;
        }
      });
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className={cn("mercury-wrapper", className)}>
      <svg className="svg-filter-hidden" aria-hidden="true" focusable="false">
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <div className="stage" id="stage" aria-hidden="true">
        {blobsData.map((data, index) => (
          <div
            key={index}
            ref={(el) => {
              blobRefs.current[index] = el;
            }}
            className="blob animate-float"
            style={{
              width: `${data.size}px`,
              height: `${data.size}px`,
              left: `${data.left}%`,
              top: `${data.top}%`,
              animationDelay: `${data.animationDelay}s`,
              animationDuration: `${data.animationDuration}s`,
            }}
          />
        ))}
      </div>

      <main className="auth-container">
        <header className="header">
          <span className="brand-id">Acessibilidade urbana</span>
          <h1>
            CAMINHO
            <br />
            LIVRE
          </h1>
        </header>

        <form autoComplete="off" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="login-email">E-mail</label>
            <input id="login-email" type="email" placeholder="voce@exemplo.com" required />
            <div className="input-glow"></div>
          </div>

          <div className="form-group">
            <label htmlFor="login-senha">Senha</label>
            <input id="login-senha" type="password" placeholder="••••••••" required />
            <div className="input-glow"></div>
          </div>

          <div className="submit-wrap">
            <div className="mercury-drop"></div>
            <button type="submit" className="btn-base">
              Entrar
            </button>
          </div>
        </form>

        <footer className="footer-nav">
          <a href="/recuperar-senha">ESQUECI MINHA SENHA</a>
          <a href="/cadastro">CRIAR CONTA</a>
        </footer>
      </main>
    </div>
  );
};

export default Component;
