"use client";

import * as React from "react";

type AuthBackdropProps = {
  children: React.ReactNode;
};

const BLOBS = [
  { className: "blob blob-left-sm animate-float", speed: 12 },
  { className: "blob blob-left-md animate-float", speed: 20 },
  { className: "blob blob-right-main animate-float", speed: 16 },
  { className: "blob blob-right-top animate-float", speed: 24 },
  { className: "blob blob-right-bridge animate-float", speed: 14 },
] as const;

export function AuthBackdrop({ children }: AuthBackdropProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const stage = stageRef.current;
    if (!stage) return;

    const blobEls = Array.from(stage.querySelectorAll<HTMLDivElement>(".blob"));
    let rafId = 0;

    function handleMove(event: MouseEvent) {
      if (media.matches) return;
      if (rafId) cancelAnimationFrame(rafId);

      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      rafId = requestAnimationFrame(() => {
        for (let i = 0; i < blobEls.length; i += 1) {
          const el = blobEls[i];
          if (!el) continue;
          const speed = BLOBS[i]?.speed ?? 14;
          el.style.marginLeft = `${x * speed}px`;
          el.style.marginTop = `${y * speed}px`;
        }
      });
    }

    function handleMotionChange() {
      if (!media.matches) return;
      for (const el of blobEls) {
        el.style.marginLeft = "0px";
        el.style.marginTop = "0px";
      }
    }

    window.addEventListener("mousemove", handleMove, { passive: true });
    media.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      media.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div className="mercury-wrapper">
      <svg className="svg-filter-hidden" aria-hidden="true" focusable="false">
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -8"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <div ref={stageRef} className="stage" aria-hidden="true">
        {BLOBS.map((blob) => (
          <div key={blob.className} className={blob.className} />
        ))}
      </div>

      {children}
    </div>
  );
}
