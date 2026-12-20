"use client";

import { Slot } from "@radix-ui/react-slot";
import { Sparkles } from "lucide-react";
import type React from "react";
import { cn } from "@/lib/utils";

export interface LiquidMetalButtonProps {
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

export function LiquidMetalButton({
  label = "Get Started",
  children,
  onClick,
  viewMode = "text",
  type = "button",
  disabled = false,
  loading = false,
  fullWidth = false,
  variant = "primary",
  asChild = false,
  className,
  wrapperClassName,
  "aria-label": ariaLabel,
}: LiquidMetalButtonProps) {
  const isDisabled = disabled || loading;
  const styles = cn(
    "inline-flex h-[46px] items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-medium no-underline transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
    variant === "secondary"
      ? "bg-[#101010] text-white/90 hover:bg-[#222222]"
      : "bg-black text-white hover:bg-[#202020]",
    fullWidth ? "w-full" : viewMode === "icon" && !children ? "w-[46px] px-0" : "min-w-[142px]",
    isDisabled && "cursor-not-allowed opacity-70",
    className
  );
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    if (isDisabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  };
  const content = children ?? (viewMode === "icon" ? <Sparkles size={16} aria-hidden="true" /> : <span>{label}</span>);

  return (
    <div className={cn(fullWidth ? "block w-full" : "inline-block", wrapperClassName)}>
      {asChild ? (
        <Slot className={styles} onClick={handleClick} aria-label={ariaLabel}
          aria-disabled={isDisabled || undefined} aria-busy={loading || undefined}
          tabIndex={isDisabled ? -1 : undefined}>
          {content}
        </Slot>
      ) : (
        <button type={type} className={styles} disabled={isDisabled}
          aria-busy={loading || undefined}
          aria-label={ariaLabel ?? (children === undefined ? label : undefined)}
          onClick={handleClick}>
          {content}
        </button>
      )}
    </div>
  );
}
