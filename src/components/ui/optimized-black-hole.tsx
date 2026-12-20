"use client";

import { useEffect, useRef, useState } from "react";
import { useAppearance } from "@/components/AppearanceControls";

type Renderer = { ready: Promise<boolean>; dispose: () => void };
type RendererModule = {
  createRenderer: (options: { canvas: HTMLCanvasElement; low?: boolean }) => Renderer;
};

export function Example() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isReady, setIsReady] = useState(false);
  const { low, light } = useAppearance();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    let renderer: Renderer | undefined;
    try {
      // Optional renderer. The static background remains available if loading fails.
      const module = require("./optimized-black-hole-utils/renderer") as RendererModule;
      renderer = module.createRenderer({ canvas, low });
      void renderer.ready.then(
        (ready) => { if (!cancelled) setIsReady(ready); },
        () => { if (!cancelled) setIsReady(false); },
      );
    } catch {
      // Keep the static fallback visible.
    }
    return () => { cancelled = true; renderer?.dispose(); };
  }, [low]);

  return <div aria-hidden="true" className="black-hole-art" style={{
    filter: light ? "invert(1)" : undefined,
    backgroundImage: `url("/images/${low ? "black-hole-low" : "black-hole"}.png"), radial-gradient(ellipse at 85% 45%, #030303 0 17%, #999 18%, #161616 24%, #030303 55%)`,
  }}>
    <canvas ref={canvasRef} className={isReady ? "is-ready" : ""} />
  </div>;
}

export default Example;
