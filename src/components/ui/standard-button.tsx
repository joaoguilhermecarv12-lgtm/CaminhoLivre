"use client";

import type React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export interface StandardButtonProps {
  label?: string;
  children?: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  viewMode?: "text" | "icon";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  variant?: "primary" | "secondary";
  asChild?: boolean;
  className?: string;
  wrapperClassName?: string;
  "aria-label"?: string;
}

export function StandardButton({
  children, label = "Get Started", type = "button", disabled = false,
  loading = false, fullWidth = false, variant = "primary", asChild = false,
  className, wrapperClassName, onClick, "aria-label": ariaLabel,
}: StandardButtonProps) {
  const styles = cn("standard-button", "standard-button-" + variant,
    fullWidth && "standard-button-full", wrapperClassName, className);
  if (asChild) {
    return <Slot className={styles} onClick={onClick} aria-label={ariaLabel}>{children}</Slot>;
  }
  return <button type={type} className={styles} disabled={disabled || loading}
    aria-busy={loading || undefined} aria-label={ariaLabel}
    onClick={onClick}>{children ?? label}</button>;
}
