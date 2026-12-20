"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { SCROLL_INTRO_VERBS } from "./data";

gsap.registerPlugin(ScrollTrigger);

export function ScrollIntro() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const items = container.querySelectorAll<HTMLLIElement>(
        ".scroll-intro-item"
      );
      if (items.length === 0) return;

      if (prefersReducedMotion) {
        items.forEach((item) => {
          item.style.opacity = "1";
          item.style.color = "#ffffff";
          item.setAttribute("data-active", "true");
        });
        return;
      }

      gsap.set(items, {
        opacity: (index: number) => (index === 0 ? 1 : 0.2),
        color: (index: number) =>
          index === 0 ? "#ffffff" : "rgba(255, 255, 255, 0.2)",
      });

      items.forEach((item, index) => {
        ScrollTrigger.create({
          trigger: item,
          start: "center center",
          end: "center center",
          scrub: 0.25,
          onEnter: () => {
            item.setAttribute("data-active", "true");
            gsap.to(item, {
              opacity: 1,
              color: "#ffffff",
              duration: 0.2,
              overwrite: "auto",
            });
          },
          onLeave: () => {
            if (index === items.length - 1) return;
            item.setAttribute("data-active", "false");
            gsap.to(item, {
              opacity: 0.2,
              color: "rgba(255, 255, 255, 0.2)",
              duration: 0.2,
              overwrite: "auto",
            });
          },
          onEnterBack: () => {
            item.setAttribute("data-active", "true");
            gsap.to(item, {
              opacity: 1,
              color: "#ffffff",
              duration: 0.2,
              overwrite: "auto",
            });
          },
          onLeaveBack: () => {
            if (index === 0) return;
            item.setAttribute("data-active", "false");
            gsap.to(item, {
              opacity: 0.2,
              color: "rgba(255, 255, 255, 0.2)",
              duration: 0.2,
              overwrite: "auto",
            });
          },
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Abertura institucional do Caminho Livre"
      className="scroll-intro"
    >
      <div className="scroll-intro-hero">
        <p className="scroll-intro-eyebrow">CAMINHO LIVRE</p>
        <h1 className="scroll-intro-title">role para descobrir.</h1>
        <p className="scroll-intro-lead">
          Uma área institucional transparente sobre por que o Caminho Livre
          existe, o que já está implementado no código hoje e o que está
          planejado para a evolução da plataforma.
        </p>

        <div className="scroll-intro-actions">
          <a href="#historia" className="scroll-intro-btn scroll-intro-btn-primary">
            Pular introdução
            <ArrowDown size={16} aria-hidden="true" />
          </a>
          <Link href="/" className="scroll-intro-btn">
            <ArrowLeft size={16} aria-hidden="true" />
            Voltar à plataforma
          </Link>
        </div>
      </div>

      <p className="sr-only">
        Caminho Livre: tecnologia e acessibilidade para circular, acessar,
        compreender, participar e exercer autonomia.
      </p>

      <div className="scroll-intro-stage" aria-hidden="true">
        <p className="scroll-intro-prefix">caminho livre para</p>
        <ul className="scroll-intro-list">
          {SCROLL_INTRO_VERBS.map((verb, index) => (
            <li
              key={verb}
              className="scroll-intro-item"
              data-active={index === 0 ? "true" : "false"}
            >
              {verb}
            </li>
          ))}
        </ul>
      </div>

      <div className="scroll-intro-footer">
        <p className="scroll-intro-caption">
          Capítulo 01 de 17 · Role para continuar a leitura
        </p>
        <div className="scroll-intro-actions" style={{ marginTop: 0 }}>
          <a href="#historia" className="scroll-intro-btn">
            Ir para História e propósito
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
