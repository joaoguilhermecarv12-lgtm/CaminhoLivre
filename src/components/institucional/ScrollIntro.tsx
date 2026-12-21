"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { useAppearance } from "@/components/AppearanceControls";
import { SCROLL_INTRO_VERBS } from "./data";
import styles from "./ScrollIntro.module.css";

gsap.registerPlugin(ScrollTrigger);

export function ScrollIntro() {
  const containerRef = useRef<HTMLElement>(null);
  const { low } = useAppearance();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (low) return;
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-intro-word]", container).forEach((word) => {
          gsap.fromTo(word, { opacity: 0.3, y: 8 }, {
            keyframes: [
              { opacity: 1, y: 0, duration: 0.3 },
              { opacity: 1, y: 0, duration: 0.4 },
              { opacity: 0.3, y: -6, duration: 0.3 },
            ],
            ease: "none",
            scrollTrigger: {
              trigger: word.closest("li"),
              start: "top 78%",
              end: "bottom 22%",
              scrub: window.matchMedia("(pointer: coarse)").matches ? true : 0.35,
            },
          });
        });
      }, container);
      return () => ctx.revert();
    });
    return () => media.revert();
  }, [low]);

  return (
    <section ref={containerRef} aria-label="Abertura institucional do Caminho Livre"
      className={styles.intro} data-low={low ? "true" : "false"}>
      <div className={styles.hero}>
        <p className="scroll-intro-eyebrow">CAMINHO LIVRE</p>
        <h1 className="scroll-intro-title">role para descobrir.</h1>
        <p className="scroll-intro-lead">
          Uma área institucional transparente sobre por que o Caminho Livre
          existe, o que já está implementado no código hoje e o que está
          planejado para a evolução da plataforma.
        </p>
        <div className="scroll-intro-actions">
          <a href="#historia" className="scroll-intro-btn scroll-intro-btn-primary">
            Pular introdução <ArrowDown size={16} aria-hidden="true" />
          </a>
          <Link href="/" className="scroll-intro-btn">
            <ArrowLeft size={16} aria-hidden="true" /> Voltar à plataforma
          </Link>
        </div>
      </div>
      <div className={styles.stage}>
        <p className={styles.prefix}>caminho livre para</p>
        <ul className={styles.words}>
          {SCROLL_INTRO_VERBS.map((verb) => (
            <li key={verb}><span data-intro-word>{verb}</span></li>
          ))}
        </ul>
      </div>
      <div className={styles.footer}>
        <p className="scroll-intro-caption">Capítulo 01 de 17 · Role para continuar a leitura</p>
        <a href="#historia" className="scroll-intro-btn">
          Ir para História e propósito <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
