import React from "react";
import type { ReactNode } from "react";

export type VisualFrameProps = {
  children: ReactNode;
  className?: string;
  aspect?: string;
};

/**
 * Consistent glass frame every per-project generative visual renders inside,
 * so five very different SVGs still read as one system.
 */
const VisualFrame = ({ children, className = "", aspect = "aspect-[4/3]" }: VisualFrameProps) => (
  <div className={`relative ${aspect} glass-panel overflow-hidden rounded-3xl ${className}`}>
    <div
      className="absolute inset-0 opacity-[0.07]"
      style={{
        backgroundImage:
          "linear-gradient(var(--color-fg) 1px, transparent 1px), linear-gradient(90deg, var(--color-fg) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    />
    <div className="absolute -inset-8 rounded-full bg-accent/10 blur-3xl" />
    <svg viewBox="0 0 200 150" className="relative h-full w-full">
      {children}
    </svg>
  </div>
);

export default VisualFrame;
