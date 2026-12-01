"use client";

import { motion } from "motion/react";
import React from "react";

import { journey } from "@/content/portfolio-data";
import { fadeUp, drawPath, stagger, viewport } from "@/lib/motion/variants";

const Journey = () => {
  return (
    <div id="journey" className="w-full scroll-mt-20 bg-bg-soft px-[6%] py-24 sm:px-[12%]">
      <motion.p
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={fadeUp}
        className="mb-2 text-center font-mono text-sm tracking-[0.2em] text-accent uppercase"
      >
        Engineering journey
      </motion.p>

      <motion.h2
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={fadeUp}
        className="mb-16 text-center text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        Where I&apos;m headed
      </motion.h2>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={stagger(0.2)}
        className="relative mx-auto max-w-2xl pl-8"
      >
        <svg className="absolute top-2 bottom-2 left-0 w-8 overflow-visible" preserveAspectRatio="none">
          <motion.line
            x1="4"
            y1="0"
            x2="4"
            y2="100%"
            stroke="var(--color-accent)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            variants={drawPath}
          />
        </svg>

        <div className="flex flex-col gap-12">
          {journey.map((item) => (
            <motion.div key={item.title} variants={fadeUp} className="relative">
              <span className="absolute top-1 -left-8 h-3 w-3 rounded-full bg-accent ring-4 ring-bg-soft" />
              <span className="font-mono text-xs tracking-[0.15em] text-accent-2 uppercase">
                {item.stage}
              </span>
              <h3 className="mt-1.5 mb-2 text-lg font-semibold">{item.title}</h3>
              <p className="text-sm leading-relaxed text-fg-muted">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Journey;
