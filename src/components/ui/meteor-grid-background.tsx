"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { useAppearance } from "@/components/AppearanceControls";
import { cn } from "@/lib/utils";
import type { MeteorGridProps } from "./meteor-scene";

export type { MeteorGridProps } from "./meteor-scene";
const MeteorScene = dynamic(() => import("./meteor-scene"), { ssr: false });
const query = "(prefers-reduced-motion: reduce)";
function subscribe(callback: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
function snapshot() { return window.matchMedia(query).matches; }

export function MeteorGrid(props: MeteorGridProps) {
  const { low, light } = useAppearance();
  const reduced = useSyncExternalStore(subscribe, snapshot, () => false);
  if (low || light || reduced) {
    return <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", props.className)}
      style={{ background: light
        ? "radial-gradient(ellipse at 70% 12%, #e1e8eb, #fff 70%)"
        : "radial-gradient(ellipse at 70% 12%, #252a2e, #030303 70%)" }} />;
  }
  return <MeteorScene {...props} />;
}
export default MeteorGrid;
