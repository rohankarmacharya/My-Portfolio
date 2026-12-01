"use client";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

import { assets } from "@/assets/assets";
import AuroraBackground from "@/components/shared/aurora-background";
import MagneticButton from "@/components/shared/motion/magnetic-button";
import { heroLines, heroFloatingTags } from "@/content/portfolio-data";
import { fadeUp, stagger, blurIn, EASE } from "@/lib/motion/variants";

const FLOAT_POSITIONS = [
  { top: "14%", left: "6%", delay: 0 },
  { top: "24%", right: "9%", delay: 0.6 },
  { top: "66%", left: "5%", delay: 1.1 },
  { top: "76%", right: "7%", delay: 0.3 },
  { top: "44%", left: "3%", delay: 1.6 },
  { top: "8%", right: "24%", delay: 0.9 },
  { top: "52%", right: "3%", delay: 1.3 },
  { top: "88%", left: "20%", delay: 0.45 },
];

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => {
      setLineIndex((i) => (i + 1) % heroLines.length);
    }, 2800);
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <div
      id="top"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden"
    >
      <AuroraBackground interactive />

      {/* Floating tech badges: decorative, hidden from screen readers */}
      <div className="absolute inset-0 -z-10 hidden md:block" aria-hidden="true">
        {heroFloatingTags.map((tag, i) => {
          const pos = FLOAT_POSITIONS[i % FLOAT_POSITIONS.length];
          if (!pos) return null;
          return (
            <motion.span
              key={tag}
              className="glass-panel absolute rounded-full border border-border px-3 py-1.5 font-mono text-xs text-fg shadow-sm"
              // Never higher than the navbar, however short the viewport.
              style={{ top: `max(${pos.top}, var(--nav-offset))`, left: pos.left, right: pos.right }}
              initial={{ opacity: 0 }}
              animate={
                reduceMotion
                  ? { opacity: 0.8 }
                  : {
                      opacity: 0.8,
                      y: [0, -14, 0],
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0.6 }
                  : {
                      opacity: { duration: 0.8, delay: 0.6 + pos.delay },
                      y: { duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: pos.delay },
                    }
              }
            >
              {tag}
            </motion.span>
          );
        })}
      </div>

      <motion.div
        initial="hidden"
        animate="show"
        variants={stagger(0.15, 0.1)}
        className="mx-auto flex w-11/12 max-w-3xl flex-col items-center gap-5 text-center"
      >
        {/* Profile Image */}
        <motion.div
          initial={{ scale: 0, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, type: "spring", stiffness: 90, delay: 0.1 }}
          className="relative"
        >
          {/* Breathing ambient glow */}
          <motion.div
            className="absolute inset-0 rounded-full blur-2xl"
            style={{ background: "radial-gradient(circle, var(--color-accent), var(--color-accent-2))" }}
            initial={{ scale: 1.1, opacity: 0.5 }}
            animate={
              reduceMotion
                ? { scale: 1.1, opacity: 0.5 }
                : { scale: [1.1, 1.35, 1.1], opacity: [0.4, 0.7, 0.4] }
            }
            transition={{ duration: 3.2, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
          />

          {/* Slowly rotating gradient ring */}
          <motion.div
            className="absolute -inset-1.5 rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, var(--color-accent), var(--color-accent-2), transparent 60%, var(--color-accent))",
            }}
            animate={reduceMotion ? {} : { rotate: 360 }}
            transition={{ duration: 9, repeat: reduceMotion ? 0 : Infinity, ease: "linear" }}
          />

          <div className="glass-panel relative rounded-full bg-bg p-1">
            <Image
              src={assets.profile_img}
              alt="Rohan Karmacharya"
              className="w-28 rounded-full sm:w-32"
              priority
            />
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.p variants={fadeUp} className="font-mono text-sm tracking-[0.25em] text-accent uppercase">
          Hi, I&apos;m Rohan Karmacharya
        </motion.p>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="text-5xl leading-[1.05] font-semibold tracking-tight sm:text-7xl lg:text-[84px]"
        >
          Backend
          <br />
          <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
            Developer
          </span>
        </motion.h1>

        {/* Rotating descriptor */}
        <motion.div variants={fadeUp} className="flex h-8 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={lineIndex}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, filter: "blur(8px)", y: -8, transition: { duration: 0.4, ease: EASE } }}
              variants={blurIn}
              className="mx-auto max-w-xl font-mono text-sm text-fg-muted sm:text-base"
            >
              {heroLines[lineIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Buttons */}
        <motion.div variants={fadeUp} className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
          <MagneticButton
            as="a"
            href="#work"
            className="flex items-center gap-2 rounded-full bg-fg px-9 py-3 font-medium text-bg shadow-lg shadow-fg/10 transition-colors duration-300 hover:bg-accent hover:text-accent-fg"
          >
            View my work
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path
                d="M4 12h14m0 0-6-6m6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </MagneticButton>

          <MagneticButton
            as="a"
            href="/resume/Rohan_Karmacharya_Resume.pdf"
            download="Rohan_Karmacharya_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-border px-9 py-3 font-medium transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            My résumé
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path
                d="M12 3v11m0 0 4-4m-4 4-4-4M5 19h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-fg-muted"
      >
        <span className="font-mono text-xs tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={reduceMotion ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: EASE }}
          className="flex h-8 w-5 justify-center rounded-full border border-border pt-1.5"
        >
          <span className="h-1.5 w-1 rounded-full bg-accent" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;
