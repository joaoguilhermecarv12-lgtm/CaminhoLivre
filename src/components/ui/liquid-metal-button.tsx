"use client";

import { liquidMetalFragmentShader, ShaderMount } from "@paper-design/shaders";
import { Slot } from "@radix-ui/react-slot";
import { Sparkles } from "lucide-react";
import type React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const STYLE_ID = "shader-canvas-style-exploded";

function ensureShaderStyles() {
  if (typeof document === "undefined" || document.getElementById(STYLE_ID)) {
    return;
  }
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    .shader-container-exploded canvas {
      width: 100% !important;
      height: 100% !important;
      display: block !important;
      position: absolute !important;
      top: 0 !important;
      left: 0 !important;
      border-radius: 100px !important;
      pointer-events: none !important;
    }
    @keyframes ripple-animation {
      0% {
        transform: translate(-50%, -50%) scale(0);
        opacity: 0.6;
      }
      100% {
        transform: translate(-50%, -50%) scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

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
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ripples, setRipples] = useState<
    Array<{ x: number; y: number; id: number }>
  >([]);

  const shaderRef = useRef<HTMLDivElement>(null);
  // biome-ignore lint/suspicious/noExplicitAny: External library without types
  const shaderMount = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rippleId = useRef(0);
  const isHoveredRef = useRef(false);
  const speedTimerRef = useRef<number | null>(null);
  const rippleTimersRef = useRef<number[]>([]);

  const isDisabled = disabled || loading;
  const isDisabledRef = useRef(isDisabled);
  const reducedMotionRef = useRef(reducedMotion);

  useEffect(() => {
    isDisabledRef.current = isDisabled;
  }, [isDisabled]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  const baseSpeed = useMemo(() => {
    if (reducedMotion) return 0;
    if (isDisabled) return 0.2;
    return variant === "secondary" ? 0.45 : 0.6;
  }, [reducedMotion, isDisabled, variant]);

  const dimensions = useMemo(() => {
    if (fullWidth) {
      return {
        width: "100%",
        height: 46,
        minWidth: undefined as number | undefined,
      };
    }
    if (viewMode === "icon") {
      return {
        width: 46,
        height: 46,
        minWidth: 46,
      };
    }
    return {
      width: children ? "auto" : 142,
      height: 46,
      minWidth: 142,
    };
  }, [fullWidth, viewMode, children]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    ensureShaderStyles();

    const mount = () => {
      try {
        if (shaderRef.current) {
          if (shaderMount.current?.destroy) {
            shaderMount.current.destroy();
          }

          shaderMount.current = new ShaderMount(
            shaderRef.current,
            liquidMetalFragmentShader,
            {
              u_repetition: 4,
              u_softness: 0.5,
              u_shiftRed: 0.3,
              u_shiftBlue: 0.3,
              u_distortion: 0,
              u_contour: 0,
              u_angle: 45,
              u_scale: 8,
              u_shape: 1,
              u_offsetX: 0.1,
              u_offsetY: -0.1,
            },
            undefined,
            reducedMotionRef.current ? 0 : variant === "secondary" ? 0.45 : 0.6,
          );
        }
      } catch (error) {
        console.error("[LiquidMetalButton] Failed to load shader:", error);
      }
    };

    mount();

    return () => {
      if (speedTimerRef.current !== null) {
        window.clearTimeout(speedTimerRef.current);
        speedTimerRef.current = null;
      }
      for (const id of rippleTimersRef.current) {
        window.clearTimeout(id);
      }
      rippleTimersRef.current = [];
      if (shaderMount.current?.destroy) {
        shaderMount.current.destroy();
        shaderMount.current = null;
      }
    };
  }, [variant]);

  useEffect(() => {
    shaderMount.current?.setSpeed?.(baseSpeed);
  }, [baseSpeed]);

  const handleMouseEnter = useCallback(() => {
    if (isDisabledRef.current) return;
    isHoveredRef.current = true;
    setIsHovered(true);
    if (!reducedMotionRef.current) {
      shaderMount.current?.setSpeed?.(1);
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    isHoveredRef.current = false;
    setIsHovered(false);
    setIsPressed(false);
    shaderMount.current?.setSpeed?.(baseSpeed);
  }, [baseSpeed]);

  const handleMouseDown = useCallback(() => {
    if (isDisabledRef.current) return;
    setIsPressed(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsPressed(false);
  }, []);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (isDisabledRef.current) {
        e.preventDefault();
        return;
      }

      if (!reducedMotionRef.current && shaderMount.current?.setSpeed) {
        shaderMount.current.setSpeed(2.4);
        if (speedTimerRef.current !== null) {
          window.clearTimeout(speedTimerRef.current);
        }
        speedTimerRef.current = window.setTimeout(() => {
          speedTimerRef.current = null;
          if (reducedMotionRef.current) {
            shaderMount.current?.setSpeed?.(0);
          } else if (isDisabledRef.current) {
            shaderMount.current?.setSpeed?.(0.2);
          } else if (isHoveredRef.current) {
            shaderMount.current?.setSpeed?.(1);
          } else {
            shaderMount.current?.setSpeed?.(
              variant === "secondary" ? 0.45 : 0.6,
            );
          }
        }, 300);
      }

      if (!reducedMotionRef.current && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = rippleId.current++;
        setRipples((prev) => [...prev, { x, y, id }]);
        const timerId = window.setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id));
          rippleTimersRef.current = rippleTimersRef.current.filter(
            (t) => t !== timerId,
          );
        }, 600);
        rippleTimersRef.current.push(timerId);
      }

      onClick?.(e);
    },
    [onClick, variant],
  );

  const transformState = isPressed
    ? "translateY(1px) scale(0.985)"
    : "translateY(0) scale(1)";

  const outerShadow = isPressed
    ? "0px 0px 0px 1px rgba(0, 0, 0, 0.5), 0px 1px 2px 0px rgba(0, 0, 0, 0.3)"
    : isHovered && !isDisabled
      ? "0px 0px 0px 1px rgba(0, 0, 0, 0.4), 0px 12px 6px 0px rgba(0, 0, 0, 0.08), 0px 8px 5px 0px rgba(0, 0, 0, 0.14), 0px 4px 4px 0px rgba(0, 0, 0, 0.18), 0px 1px 2px 0px rgba(0, 0, 0, 0.22)"
      : "0px 0px 0px 1px rgba(0, 0, 0, 0.3), 0px 24px 12px 0px rgba(0, 0, 0, 0.06), 0px 12px 9px 0px rgba(0, 0, 0, 0.12), 0px 6px 6px 0px rgba(0, 0, 0, 0.16), 0px 2px 5px 0px rgba(0, 0, 0, 0.18)";

  const innerBackground =
    variant === "secondary"
      ? "linear-gradient(180deg, #161616 0%, #030303 100%)"
      : "linear-gradient(180deg, #202020 0%, #000000 100%)";

  const textColor = isDisabled
    ? "rgba(255, 255, 255, 0.45)"
    : isHovered
      ? variant === "secondary"
        ? "rgba(255, 255, 255, 0.92)"
        : "#e5e5e5"
      : variant === "secondary"
        ? "rgba(255, 255, 255, 0.78)"
        : "#a3a3a3";

  const interactiveClassName = cn(
    "relative z-40 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-0 bg-transparent px-6 text-sm font-medium outline-none transition-colors duration-300",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
    viewMode === "icon" && !children ? "px-0" : "",
    fullWidth ? "w-full" : "",
    isDisabled ? "cursor-not-allowed" : "cursor-pointer",
    className,
  );

  const interactiveStyle: React.CSSProperties = {
    height: `${dimensions.height}px`,
    minHeight: `${dimensions.height}px`,
    width: fullWidth ? "100%" : dimensions.width === "auto" ? "auto" : `${dimensions.width}px`,
    minWidth: dimensions.minWidth ? `${dimensions.minWidth}px` : undefined,
    color: textColor,
    textShadow: "0px 1px 2px rgba(0, 0, 0, 0.5)",
    textDecoration: "none",
    transform: `translateZ(20px) ${transformState}`,
    transition:
      "transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), color 0.25s ease",
  };

  const content =
    children !== undefined ? (
      children
    ) : viewMode === "icon" ? (
      <Sparkles
        size={16}
        aria-hidden="true"
        style={{
          color: textColor,
          filter: "drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.5))",
        }}
      />
    ) : (
      <span>{label}</span>
    );

  return (
    <div
      className={cn(
        "relative",
        fullWidth ? "block w-full" : "inline-block",
        isDisabled ? "opacity-70" : "",
        wrapperClassName,
      )}
      style={{
        perspective: "1000px",
        perspectiveOrigin: "50% 50%",
      }}
    >
      <div
        ref={containerRef}
        style={{
          position: "relative",
          width: fullWidth ? "100%" : dimensions.width === "auto" ? "auto" : `${dimensions.width}px`,
          minWidth: dimensions.minWidth ? `${dimensions.minWidth}px` : undefined,
          height: `${dimensions.height}px`,
          borderRadius: "100px",
          transformStyle: "preserve-3d",
          transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {/* Liquid Metal Shader Rim */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "100px",
            boxShadow: outerShadow,
            background: "transparent",
            transform: `translateZ(0px) ${transformState}`,
            transition:
              "transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
            zIndex: 10,
            pointerEvents: "none",
            opacity: variant === "secondary" ? 0.72 : 1,
          }}
        >
          <div
            ref={shaderRef}
            className="shader-container-exploded"
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              borderRadius: "100px",
              overflow: "hidden",
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Inner Dark Metallic Surface */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "2px",
            borderRadius: "100px",
            background: innerBackground,
            boxShadow: isPressed
              ? "inset 0px 2px 4px rgba(0, 0, 0, 0.55), inset 0px 1px 2px rgba(0, 0, 0, 0.4)"
              : "inset 0px 1px 0px rgba(255, 255, 255, 0.06)",
            transform: `translateZ(10px) ${transformState}`,
            transition:
              "transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
            zIndex: 20,
            pointerEvents: "none",
          }}
        />

        {/* Ripple Overlay */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "100px",
            overflow: "hidden",
            zIndex: 30,
            pointerEvents: "none",
          }}
        >
          {ripples.map((ripple) => (
            <span
              key={ripple.id}
              style={{
                position: "absolute",
                left: `${ripple.x}px`,
                top: `${ripple.y}px`,
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0) 70%)",
                pointerEvents: "none",
                animation: "ripple-animation 0.6s ease-out",
              }}
            />
          ))}
        </div>

        {/* Interactive Element */}
        {asChild ? (
          <Slot
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            className={interactiveClassName}
            style={interactiveStyle}
            aria-label={ariaLabel}
          >
            {children}
          </Slot>
        ) : (
          <button
            type={type}
            disabled={isDisabled}
            aria-busy={loading || undefined}
            aria-label={ariaLabel ?? (children === undefined ? label : undefined)}
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            className={interactiveClassName}
            style={interactiveStyle}
          >
            {content}
          </button>
        )}
      </div>
    </div>
  );
}
