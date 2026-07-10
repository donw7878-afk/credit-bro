"use client";

import { useRef } from "react";
import { motion, useMotionValue, useAnimationFrame } from "framer-motion";

const ITEMS = [
  "No Hard Pull",
  "Cancel Anytime",
  "AI Dispute Included Free",
  "110% Money-Back Guarantee",
  "3 Bureau Monitoring",
  "Live Soon!",
];

/* teal → gold → orange → violet, cycling per item */
const ITEM_COLORS = ["#22D3EE", "#FBBF24", "#F97316", "#A78BFA"];

const FULL_SPEED = 40; // px/s
const SLOW_SPEED = 15; // px/s on hover

export default function Marquee() {
  const x = useMotionValue(0);
  const trackRef = useRef(null);
  const speedRef = useRef(FULL_SPEED);
  const currentSpeed = useRef(FULL_SPEED);

  useAnimationFrame((_, delta) => {
    /* Ease toward target speed so hover slow-down feels fluid */
    currentSpeed.current += (speedRef.current - currentSpeed.current) * 0.08;
    let next = x.get() - (currentSpeed.current * delta) / 1000;
    const track = trackRef.current;
    if (track) {
      const half = track.scrollWidth / 2;
      if (half > 0 && -next >= half) next += half;
    }
    x.set(next);
  });

  const row = ITEMS.concat(ITEMS); // duplicate for seamless loop

  return (
    <section
      aria-label="Membership guarantees"
      className="marquee-mask relative overflow-hidden border-y border-white/8 bg-space-900 py-5"
      onMouseEnter={() => (speedRef.current = SLOW_SPEED)}
      onMouseLeave={() => (speedRef.current = FULL_SPEED)}
    >
      <motion.div ref={trackRef} style={{ x }} className="flex w-max items-center">
        {row.map((item, i) => (
          <motion.span
            key={`${item}-${i}`}
            whileHover={{ scale: 1.05 }}
            style={{ color: ITEM_COLORS[i % ITEM_COLORS.length] }}
            className="flex shrink-0 items-center gap-3 px-8 font-display text-sm font-semibold tracking-wide whitespace-nowrap"
          >
            {item === "Live Soon!" && (
              <span className="live-dot inline-block h-2 w-2 rounded-full bg-live" />
            )}
            {item}
            <span aria-hidden className="pl-8 opacity-50">
              ·
            </span>
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}
