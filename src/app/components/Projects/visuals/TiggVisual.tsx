"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

// Three accounting primitives (Contacts / Journals / Accounts) in sync: a
// traveling pulse along the triangle stands in for the SDK keeping them consistent.
const CONTACTS = { id: "contacts", x: 60, y: 108, label: "Contacts" };
const JOURNALS = { id: "journals", x: 100, y: 42, label: "Journals" };
const ACCOUNTS = { id: "accounts", x: 140, y: 108, label: "Accounts" };
const NODES = [CONTACTS, JOURNALS, ACCOUNTS];

const TiggVisual = () => {
  const reduce = useReducedMotion();

  return (
    <>
      <polygon
        points={NODES.map((n) => `${n.x},${n.y}`).join(" ")}
        fill="none"
        stroke="var(--color-border)"
        strokeWidth="1.5"
      />
      {!reduce && (
        <motion.circle
          r="4"
          fill="var(--color-accent-2)"
          animate={{
            cx: [CONTACTS.x, JOURNALS.x, ACCOUNTS.x, CONTACTS.x],
            cy: [CONTACTS.y, JOURNALS.y, ACCOUNTS.y, CONTACTS.y],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      )}
      {NODES.map((n) => (
        <g key={n.id}>
          <circle
            cx={n.x}
            cy={n.y}
            r="7"
            fill="var(--color-bg)"
            stroke="var(--color-accent)"
            strokeWidth="1.6"
          />
          <text
            x={n.x}
            y={n.y + 20}
            textAnchor="middle"
            fontSize="8"
            fill="var(--color-fg-muted)"
            fontFamily="var(--font-mono)"
          >
            {n.label}
          </text>
        </g>
      ))}
    </>
  );
};

export default TiggVisual;
