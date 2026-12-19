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
 * Fundo líquido (blobs + filtro #gooey + parallax) compartilhado pelas telas de autenticação.
 * Fica no layout do grupo (auth), então não reinicia ao navegar entre as telas.
 * Estilos: seção "Login Caminho Livre" do globals.css (escopados em .mercury-wrapper).
 */
export function AuthBackdrop({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  // Valores aleatórios só no cliente, após a montagem (evita erro de hidratação).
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

  const blobRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      blobRefs.current.forEach((blob, index) => {
        if (blob) {
          const speed = (index + 1) * 20;
          // Margens para não sobrescrever o transform da animação CSS
          blob.style.marginLeft = `${x * speed}px`;
          blob.style.marginTop = `${y * speed}px`;
        }
      });
    };

    let attached = false;
    const sync = () => {
      if (reduceMotion.matches) {
        if (attached) {
          document.removeEventListener("mousemove", handleMouseMove);
          attached = false;
        }
        blobRefs.current.forEach((blob) => {
          if (blob) {
            blob.style.marginLeft = "";
            blob.style.marginTop = "";
          }
        });
      } else if (!attached) {
        document.addEventListener("mousemove", handleMouseMove);
        attached = true;
      }
    };

    sync();
    reduceMotion.addEventListener("change", sync);
    return () => {
      reduceMotion.removeEventListener("change", sync);
      document.removeEventListener("mousemove", handleMouseMove);
    };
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

      {children}
    </div>
  );
}
