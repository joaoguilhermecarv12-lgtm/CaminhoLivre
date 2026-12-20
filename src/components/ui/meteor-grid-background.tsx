"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useAppearance } from "@/components/AppearanceControls";
import { cn } from "@/lib/utils";
import type { MeteorGridProps } from "./meteor-scene";
import styles from "./meteor-grid-background.module.css";

export type { MeteorGridProps } from "./meteor-scene";
const MeteorScene = dynamic(() => import("./meteor-scene"), { ssr: false });
const query = "(prefers-reduced-motion: reduce)";
function subscribe(callback: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
function snapshot() { return window.matchMedia(query).matches; }

function StillGrid({ className, light, reduced }: {
  className?: string; light: boolean; reduced: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pulse, setPulse] = useState<{ x: number; y: number; id: number } | null>(null);
  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || reduced) return;
    const press = (event: PointerEvent) => {
      if (event.target instanceof Element &&
        event.target.closest("a, button, input, select, textarea, form, [data-ui]")) return;
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      setPulse(previous => ({ x: event.clientX - rect.left, y: event.clientY - rect.top,
        id: (previous?.id ?? 0) + 1 }));
    };
    host.addEventListener("pointerdown", press, { passive: true });
    return () => host.removeEventListener("pointerdown", press);
  }, [reduced]);
  return <div ref={ref} data-slot="meteor-grid" aria-hidden="true"
    style={className?.split(" ").includes("fixed") ? { position: "fixed" } : undefined}
    className={cn(styles.still, light && styles.light, !reduced && styles.moving, className)}>
    <div className={styles.grid} />
    {!reduced && pulse && <span key={pulse.id} className={styles.pulse}
      style={{ left: pulse.x, top: pulse.y }} />}
  </div>;
}

export function MeteorGrid(props: MeteorGridProps) {
  const { low, light } = useAppearance();
  const reduced = useSyncExternalStore(subscribe, snapshot, () => false);
  if (low || reduced) {
    return <StillGrid className={props.className} light={light} reduced={reduced} />;
  }
  // Inverting the monochrome scene preserves the existing waves and pointer pulses.
  return <MeteorScene {...props} style={{
    ...props.style, filter: light ? "invert(1)" : props.style?.filter,
  }} vignette={light ? Math.min(props.vignette ?? 0.45, 0.2) : props.vignette} />;
}
export default MeteorGrid;
