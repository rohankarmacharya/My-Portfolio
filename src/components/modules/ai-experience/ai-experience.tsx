"use client";

import { motion, useReducedMotion } from "motion/react";
import React from "react";
import type { IconType } from "react-icons";
import { SiGooglegemini, SiLangchain } from "react-icons/si";

import { aiExperience } from "@/content/portfolio-data";
import { fadeUp, stagger, scaleIn, viewport } from "@/lib/motion/variants";

const ICONS: Record<string, IconType> = { "Gemini API": SiGooglegemini, LangChain: SiLangchain };

const PromptFlow = () => {
  const reduce = useReducedMotion();
  const bubbles = [
    { text: "Raw compliance requirement", align: "left" },
    { text: "Gemini + LangChain", align: "right", accent: true },
    { text: "Structured guideline", align: "left" },
  ];

  return (
    <div className="glass-panel flex flex-col gap-3 rounded-3xl p-6">
      {bubbles.map((b, i) => (
        <motion.div
          key={b.text}
          initial={{ opacity: 0, x: b.align === "left" ? -16 : 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6, delay: reduce ? 0 : i * 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`max-w-[85%] rounded-2xl px-4 py-2.5 font-mono text-sm ${
            b.align === "right" ? "self-end" : "self-start"
          } ${b.accent ? "bg-accent text-accent-fg" : "border border-border bg-bg-soft text-fg-muted"}`}
        >
          {b.text}
        </motion.div>
      ))}
    </div>
  );
};

const AIExperience = () => {
  return (
    <div className="w-full scroll-mt-20 px-[6%] py-24 sm:px-[12%]">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <motion.div initial="hidden" whileInView="show" viewport={viewport} variants={stagger(0.12)}>
          <motion.p
            variants={fadeUp}
            className="mb-2 font-mono text-sm tracking-[0.2em] text-accent uppercase"
          >
            AI &amp; LLM experience
          </motion.p>
          <motion.h2 variants={fadeUp} className="mb-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Backends that reason, not just respond
          </motion.h2>
          <motion.p variants={fadeUp} className="mb-8 leading-relaxed text-fg-muted">
            {aiExperience.intro}
          </motion.p>

          <motion.ul variants={stagger(0.08)} className="flex flex-col gap-3">
            {aiExperience.points.map((point) => {
              const Icon = ICONS[point.label];
              return (
                <motion.li
                  key={point.label}
                  variants={scaleIn}
                  className="glass-panel flex items-center gap-3 rounded-xl px-4 py-3"
                >
                  {Icon && <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />}
                  <span className="text-sm">
                    <span className="font-medium">{point.label}</span>
                    <span className="text-fg-muted">: {point.description}</span>
                  </span>
                </motion.li>
              );
            })}
          </motion.ul>
        </motion.div>

        <PromptFlow />
      </div>
    </div>
  );
};

export default AIExperience;
