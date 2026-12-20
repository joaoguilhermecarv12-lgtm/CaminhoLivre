"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { useAppearance } from "@/components/AppearanceControls";
import BlackHole from "@/components/ui/optimized-black-hole";
import { SCROLL_INTRO_VERBS } from "./data";

gsap.registerPlugin(ScrollTrigger);

export function ScrollIntro() {
  const containerRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { low } = useAppearance();
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const track = container?.querySelector(".scroll-intro-track");
    if (!track || low || reduced) return;
    const trigger = ScrollTrigger.create({
      trigger: track, start: "top 45%", end: "bottom 55%",
      onUpdate: ({ progress }) => {
        setActive(Math.min(SCROLL_INTRO_VERBS.length - 1,
          Math.floor(progress * SCROLL_INTRO_VERBS.length)));
      },
    });
    return () => trigger.kill();
  }, [low, reduced]);

  return (
    <section
      ref={containerRef}
      aria-label="Abertura institucional do Caminho Livre"
      className="scroll-intro"
    >
      <div className="scroll-intro-hero">
        <BlackHole />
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

      {low || reduced ? (
        <div className="scroll-intro-static" aria-hidden="true">
          <p className="scroll-intro-prefix">caminho livre para</p>
          <ul>{SCROLL_INTRO_VERBS.map(verb => <li key={verb}>{verb}</li>)}</ul>
        </div>
      ) : (
        <div className="scroll-intro-track" aria-hidden="true"
          style={{ height: `${SCROLL_INTRO_VERBS.length * 42}svh` }}>
          <div className="scroll-intro-line">
            <p className="scroll-intro-prefix">caminho livre para</p>
            <span key={active} className="scroll-intro-word">{SCROLL_INTRO_VERBS[active]}</span>
          </div>
        </div>
      )}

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
