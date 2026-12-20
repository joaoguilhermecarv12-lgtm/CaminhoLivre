"use client";

import * as React from "react";
import { MeteorGrid } from "@/components/ui/meteor-grid-background";

type AuthBackdropProps = {
  children: React.ReactNode;
};

export function AuthBackdrop({ children }: AuthBackdropProps) {
  return (
    <div className="mercury-wrapper">
      <MeteorGrid
        className="fixed inset-0 z-0"
        backgroundColor="#030303"
        blockColor="#2a2a2a"
        glowColor="#707070"
        scanColor="#d0d0d0"
        meteorColor="#e8e8e8"
        shardColor="#cccccc"
        wallGlow={0.24}
        bloom={0.35}
        vignette={0.55}
      />

      {children}
    </div>
  );
}
