"use client";

import { motion, useReducedMotion } from "motion/react";
import React from "react";

// Records -> Verified -> Statistics: raw directory records run through an ETL check before they
// feed the live public statistics, abstracted. Pulses keep flowing and the bars keep shifting to
// stand in for data that stays live, not a one-off import.
const FLOW_Y = 66;
const LABEL_Y = 102;
const RECORDS = { x: 22, width: 36, rowHeight: 8, rows: [48, 62, 76], label: "Records" };
const VERIFY = { x: 95, r: 10, label: "Verified" };
const CHART = { baseY: 86, barWidth: 8, bars: [132, 144, 156, 168], heights: [14, 22, 18, 30] };
const CHART_START = 128;
const CHART_END = 180;
const CHART_LABEL = { x: 154, label: "Statistics" };
const BAR_LIFT = 6;
const PULSE_DURATION = 2.4;
const PULSES = [0, 1, 2];

const SbrVisual = () => {
  const reduce = useReducedMotion();
  const recordsEnd = RECORDS.x + RECORDS.width;

  return (
    <>
      <line
        x1={recordsEnd}
        y1={FLOW_Y}
        x2={CHART_START}
        y2={FLOW_Y}
        stroke="var(--color-border)"
        strokeWidth="1.5"
      />
      {PULSES.map(
        (i) =>
          !reduce && (
            <motion.circle
              key={i}
              r="2.5"
              cy={FLOW_Y}
              fill="var(--color-accent)"
              animate={{ cx: [recordsEnd, VERIFY.x, CHART_START], opacity: [0, 1, 0] }}
              transition={{
                duration: PULSE_DURATION,
                repeat: Infinity,
                ease: "linear",
                delay: (i * PULSE_DURATION) / PULSES.length,
              }}
            />
          ),
      )}

      {RECORDS.rows.map((y) => (
        <rect
          key={y}
          x={RECORDS.x}
          y={y}
          width={RECORDS.width}
          height={RECORDS.rowHeight}
          rx="2"
          fill="var(--color-bg)"
          stroke="var(--color-accent)"
          strokeWidth="1.4"
          opacity="0.8"
        />
      ))}

      {!reduce && (
        <motion.circle
          cx={VERIFY.x}
          cy={FLOW_Y}
          fill="none"
          stroke="var(--color-accent-2)"
          strokeWidth="1.2"
          animate={{ r: [VERIFY.r, VERIFY.r + 6], opacity: [0.6, 0] }}
          transition={{ duration: PULSE_DURATION / PULSES.length, repeat: Infinity, ease: "easeOut" }}
        />
      )}
      <circle
        cx={VERIFY.x}
        cy={FLOW_Y}
        r={VERIFY.r}
        fill="var(--color-bg)"
        stroke="var(--color-accent-2)"
        strokeWidth="1.8"
      />
      <path
        d={`M${VERIFY.x - 4.5} ${FLOW_Y} l3.5 3.5 l6 -7`}
        fill="none"
        stroke="var(--color-accent-2)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <line
        x1={CHART_START}
        y1={CHART.baseY}
        x2={CHART_END}
        y2={CHART.baseY}
        stroke="var(--color-border)"
        strokeWidth="1.5"
      />
      {CHART.bars.map((x, i) => {
        const h = CHART.heights[i] ?? 0;
        return (
          <motion.rect
            key={x}
            x={x}
            width={CHART.barWidth}
            rx="2"
            fill="var(--color-accent-soft)"
            stroke="var(--color-accent)"
            strokeWidth="1.4"
            initial={{ y: CHART.baseY - h, height: h }}
            animate={
              reduce
                ? { y: CHART.baseY - h, height: h }
                : {
                    y: [CHART.baseY - h, CHART.baseY - h - BAR_LIFT, CHART.baseY - h],
                    height: [h, h + BAR_LIFT, h],
                  }
            }
            transition={{ duration: 3, repeat: reduce ? 0 : Infinity, ease: "easeInOut", delay: i * 0.4 }}
          />
        );
      })}

      {[
        { x: RECORDS.x + RECORDS.width / 2, label: RECORDS.label },
        { x: VERIFY.x, label: VERIFY.label },
        CHART_LABEL,
      ].map((l) => (
        <text
          key={l.label}
          x={l.x}
          y={LABEL_Y}
          textAnchor="middle"
          fontSize="8"
          fill="var(--color-fg-muted)"
          fontFamily="var(--font-mono)"
        >
          {l.label}
        </text>
      ))}
    </>
  );
};

export default SbrVisual;
