"use client";

import { useEffect, useRef, useState } from "react";
import { createRenderer } from "./optimized-black-hole-utils/renderer";
import { useAppearance } from "@/components/AppearanceControls";

export function Example() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isReady, setIsReady] = useState(false);
  const { low } = useAppearance();
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    const renderer = createRenderer({ canvas, low });
    void renderer.ready.then((ready) => { if (!cancelled) setIsReady(ready); });
    return () => { cancelled = true; renderer.dispose(); };
  }, [low]);
  return <div aria-hidden="true" className="black-hole-art">
    <canvas ref={canvasRef} className={isReady ? "is-ready" : ""} />
  </div>;
}

export default Example;
