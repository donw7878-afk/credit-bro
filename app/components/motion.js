"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useMotionValue, animate } from "framer-motion";

/* Global motion rules: whileInView, once, -80px margin */
export const VIEWPORT = { once: true, margin: "-80px" };

/* next/link with framer-motion props (client-side nav + prefetch) */
export const MotionLink = motion.create(Link);

/* Default entrance: y:60 fade, 0.75s easeOut */
export const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

export const staggerParent = (stagger = 0.12, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

export const springIn = {
  hidden: { opacity: 0, scale: 0.9 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 200, damping: 20 },
  },
};

/* Counts from → to when the element scrolls into view */
export function CountUp({ from = 0, to, duration = 1.6, className = "", delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const mv = useMotionValue(from);
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration, delay, mv]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
