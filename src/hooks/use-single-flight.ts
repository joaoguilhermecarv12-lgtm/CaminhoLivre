"use client";

import { useCallback, useRef } from "react";

/** Bloqueia duplo clique: ignora novas chamadas enquanto a anterior não terminou. */
export function useSingleFlight() {
  const busy = useRef(false);
  return useCallback(async (fn: () => Promise<void>) => {
    if (busy.current) return;
    busy.current = true;
    try {
      await fn();
    } finally {
      busy.current = false;
    }
  }, []);
}
