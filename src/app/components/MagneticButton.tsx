"use client";

import React, { useRef } from "react";
import type { MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import type { HTMLMotionProps } from "motion/react";

type MagneticOwnProps = {
  /** How far the element follows the cursor, as a fraction of the cursor's offset from center. */
  strength?: number;
};

export type MagneticButtonProps =
  | (MagneticOwnProps & HTMLMotionProps<"button"> & { as?: "button" })
  | (MagneticOwnProps & HTMLMotionProps<"a"> & { as: "a" });

/**
 * Wraps a button or an anchor with a subtle magnetic pull toward the
 * cursor on hover. Disabled entirely under prefers-reduced-motion, where it
 * renders as a plain element with no transform tricks.
 */
const MagneticButton = ({ strength = 0.35, ...props }: MagneticButtonProps) => {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const setRef = (element: HTMLElement | null) => {
    ref.current = element;
  };

  // Spread first, so a caller's own props (onClick, className, ...) win over these defaults.
  const magnetic = {
    ref: setRef,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: reduceMotion ? undefined : { x: springX, y: springY },
    whileTap: { scale: 0.96 },
  };

  // `as` only selects the element; it must not reach the DOM.
  if (props.as === "a") {
    const { as, ...anchorProps } = props;
    return <motion.a {...magnetic} {...anchorProps} />;
  }
  const { as, ...buttonProps } = props;
  return <motion.button {...magnetic} {...buttonProps} />;
};

export default MagneticButton;
