"use client";

import { motion, useReducedMotion } from "motion/react";
import React from "react";

// Job -> Driver -> Delivered: a freight request moving from posting to drop-off, abstracted.
// The pin marks the destination.
const JOB = { x: 40, y: 75, label: "Job" };
const DELIVERED = { x: 160, y: 75, label: "Delivered" };
const STOPS = [JOB, { x: 100, y: 75, label: "Driver" }, DELIVERED];

const FreightconxVisual = () => {
  const reduce = useReducedMotion();

  return (
    <>
      <line
        x1={JOB.x}
        y1={JOB.y}
        x2={DELIVERED.x}
        y2={DELIVERED.y}
        stroke="var(--color-border)"
        strokeWidth="1.5"
      />
      {[0, 1].map(
        (i) =>
          !reduce && (
            <motion.circle
              key={i}
              r="3.5"
              fill="var(--color-accent)"
              animate={{ cx: [JOB.x, DELIVERED.x], cy: JOB.y }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: i * 1.1 }}
            />
          ),
      )}
      {STOPS.map((s, i) => (
        <g key={s.label}>
          <rect
            x={s.x - 14}
            y={s.y - 14}
            width="28"
            height="28"
            rx="8"
            fill="var(--color-bg)"
            stroke={i === 2 ? "var(--color-accent-2)" : "var(--color-accent)"}
            strokeWidth="1.6"
          />
          <text
            x={s.x}
            y={s.y + 30}
            textAnchor="middle"
            fontSize="8"
            fill="var(--color-fg-muted)"
            fontFamily="var(--font-mono)"
          >
            {s.label}
          </text>
        </g>
      ))}
      <g transform={`translate(${DELIVERED.x} ${DELIVERED.y - 1})`}>
        <path
          d="M0 -7C-4 -7 -6 -4 -6 -1.5C-6 2 0 8 0 8C0 8 6 2 6 -1.5C6 -4 4 -7 0 -7Z"
          fill="none"
          stroke="var(--color-accent-2)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="0" cy="-1.5" r="2" fill="var(--color-accent-2)" />
      </g>
    </>
  );
};

export default FreightconxVisual;
