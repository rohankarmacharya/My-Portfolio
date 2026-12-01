"use client";

import { motion, useReducedMotion } from "motion/react";
import React from "react";

// Reporting bars with a trend line over them: verified data rolling up into statistics, abstracted.
const BASE_Y = 118;
const BAR_WIDTH = 14;
const PEAK = 70;
const HEIGHTS = [30, 42, 38, 56, PEAK];
const barX = (i: number) => 40 + i * 24;
const BAR_CENTER_OFFSET = BAR_WIDTH / 2;
const TREND_LIFT = 8;
const TREND_POINTS = HEIGHTS.map((h, i) => `${barX(i) + BAR_CENTER_OFFSET},${BASE_Y - h - TREND_LIFT}`).join(
  " ",
);
const LAST_BAR = HEIGHTS.length - 1;

const SbrVisual = () => {
  const reduce = useReducedMotion();

  return (
    <>
      <line x1="30" y1={BASE_Y} x2="170" y2={BASE_Y} stroke="var(--color-border)" strokeWidth="1.5" />
      {HEIGHTS.map((h, i) => (
        <motion.rect
          key={barX(i)}
          x={barX(i)}
          width={BAR_WIDTH}
          rx="3"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="1.4"
          opacity="0.8"
          initial={reduce ? { y: BASE_Y - h, height: h } : { y: BASE_Y, height: 0 }}
          whileInView={{ y: BASE_Y - h, height: h }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.12, ease: "easeOut" }}
        />
      ))}
      <motion.polyline
        points={TREND_POINTS}
        fill="none"
        stroke="var(--color-accent-2)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.5, ease: "easeInOut" }}
      />
      <circle
        cx={barX(LAST_BAR) + BAR_CENTER_OFFSET}
        cy={BASE_Y - PEAK - TREND_LIFT}
        r="3.5"
        fill="var(--color-bg)"
        stroke="var(--color-accent-2)"
        strokeWidth="1.8"
      />
    </>
  );
};

export default SbrVisual;
