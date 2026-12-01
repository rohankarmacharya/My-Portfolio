"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

import { techStack, stats } from "@/content/portfolio-data";
import { fadeUp, scaleIn, stagger, viewport } from "@/lib/motion/variants";
import type { TechItem } from "@/types/content";

type AnimatedCounterProps = { value: number; suffix?: string };

const AnimatedCounter = ({ value, suffix = "" }: AnimatedCounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduceMotion]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {reduceMotion ? value : display}
      {suffix}
    </span>
  );
};

const Chip = ({ name, icon: Icon }: TechItem) => (
  <motion.div
    variants={scaleIn}
    whileHover={{ y: -4, scale: 1.04 }}
    className="group glass-panel flex cursor-default items-center gap-2.5 rounded-xl px-4 py-2.5 transition-colors duration-300 hover:border-accent/50"
  >
    {Icon ? (
      <Icon
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-fg-muted transition-colors duration-300 group-hover:text-accent"
      />
    ) : (
      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-sm bg-accent/15 font-mono text-[9px] font-bold text-accent">
        {name.slice(0, 1)}
      </span>
    )}
    <span className="text-sm font-medium">{name}</span>
  </motion.div>
);

const TechStack = () => {
  return (
    <div id="stack" className="w-full scroll-mt-20 bg-bg-soft px-[6%] py-24 sm:px-[12%]">
      <motion.p
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={fadeUp}
        className="mb-2 text-center font-mono text-sm tracking-[0.2em] text-accent uppercase"
      >
        The toolbox
      </motion.p>

      <motion.h2
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={fadeUp}
        className="text-center text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        Tech stack
      </motion.h2>

      {/* Stats strip */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={stagger(0.1)}
        className="mx-auto mt-14 mb-20 grid max-w-4xl grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <motion.div key={stat.label} variants={fadeUp} className="glass-panel rounded-2xl p-6 text-center">
            <div className="text-3xl font-semibold text-accent sm:text-4xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-2 text-xs leading-snug text-fg-muted">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Category groups */}
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        {techStack.map((group) => (
          <motion.div
            key={group.category}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            variants={stagger(0.06)}
          >
            <motion.h3
              variants={fadeUp}
              className="mb-4 font-mono text-sm tracking-[0.15em] text-fg-muted uppercase"
            >
              {group.category}
            </motion.h3>
            <motion.div variants={stagger(0.05)} className="flex flex-wrap gap-3">
              {group.items.map((item) => (
                <Chip key={item.name} {...item} />
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
