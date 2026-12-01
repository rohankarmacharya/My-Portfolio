"use client";

import React, { useEffect, useRef } from "react";

/**
 * Shared ambient signature background: layered blurred aurora blobs.
 * Pure transform/opacity animation (no canvas/particles) so it stays cheap.
 * When `interactive`, a soft glow tracks the pointer via a CSS variable,
 * updated through rAF so it never fires on every raw mousemove event.
 */
export type AuroraBackgroundProps = {
  interactive?: boolean;
  className?: string;
};

const AuroraBackground = ({ interactive = false, className = "" }: AuroraBackgroundProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    if (!interactive) return;
    const el = ref.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty("--pointer-x", `${x}%`);
        el.style.setProperty("--pointer-y", `${y}%`);
        frame.current = null;
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [interactive]);

  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <div className="animate-aurora-1 absolute top-[-10%] left-[10%] h-[42rem] w-[42rem] rounded-full bg-accent/25 blur-[110px]" />
      <div className="animate-aurora-2 absolute top-[15%] right-[5%] h-[34rem] w-[34rem] rounded-full bg-accent-2/20 blur-[100px]" />
      <div className="animate-aurora-3 absolute bottom-[-15%] left-[30%] h-[36rem] w-[36rem] rounded-full bg-accent/15 blur-[120px]" />

      {interactive && (
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 dark:opacity-60"
          style={{
            background:
              "radial-gradient(600px circle at var(--pointer-x, 50%) var(--pointer-y, 50%), color-mix(in srgb, var(--color-accent) 12%, transparent), transparent 70%)",
          }}
        />
      )}

      <div className="noise-overlay" />
    </div>
  );
};

export default AuroraBackground;
