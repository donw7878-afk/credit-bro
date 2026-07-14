"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const HAND_SRC = "/assets/hang_loose.png";

/* Button footprint (px, square source image) and fragment grid: 6×8 = 48 pieces */
const W = 90;
const H = 90;
const COLS = 6;
const ROWS = 8;
const CELL_W = W / COLS;
const CELL_H = H / ROWS;

/* Dissolve cycle: idle 5–7s → out 1.5s → gone 0.5s → in ~1.6s → pulse */
const CYCLE_MIN_MS = 5000;
const CYCLE_JITTER_MS = 2000;
/* the two hands must never dissolve at the same moment */
const DISSOLVE_GAP_MS = 2500;

function scrollToHeroForm() {
  const form = document.getElementById("hero-signup");
  if (!form) return;
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => {
    document.getElementById("hero-first-name")?.focus({ preventScroll: true });
  }, 700);
}

function HandImage({ style }) {
  return (
    <img
      src={HAND_SRC}
      alt=""
      draggable={false}
      width={W}
      height={H}
      style={{ width: W, height: "auto", ...style }}
    />
  );
}

/* ── Fragment scatter data (stable per mount, random per fragment) ── */

function useFragments() {
  return useMemo(
    () =>
      Array.from({ length: COLS * ROWS }, (_, i) => ({
        col: i % COLS,
        row: Math.floor(i / COLS),
        /* drift: sideways spread, mostly upward like sparks, some sink */
        dx: (Math.random() - 0.5) * 170,
        dy: Math.random() < 0.3 ? 20 + Math.random() * 50 : -(30 + Math.random() * 80),
        rot: (Math.random() - 0.5) * 240,
        delay: Math.random() * 0.4,
      })),
    [],
  );
}

const fragmentVariants = {
  idle: { x: 0, y: 0, rotate: 0, opacity: 1, transition: { duration: 0 } },
  out: (f) => ({
    x: f.dx,
    y: f.dy,
    rotate: f.rot,
    opacity: 0,
    transition: { duration: 1.1, delay: f.delay, ease: "easeOut" },
  }),
  in: (f) => ({
    x: 0,
    y: 0,
    rotate: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 14,
      delay: f.delay * 0.6,
      opacity: { duration: 0.45, delay: f.delay * 0.6 },
    },
  }),
};

/* ── One floating shaka hand ── */

function ShakaButton({ side, lastDissolveRef, initialDelayMs }) {
  const [phase, setPhase] = useState("idle"); // idle | out | gone | in | pulse
  const hoveredRef = useRef(false);
  const timerRef = useRef(null);
  const firstCycleRef = useRef(true);
  const reduceMotion = useReducedMotion();
  const fragments = useFragments();

  useEffect(() => {
    if (reduceMotion) return undefined;

    const schedule = (ms, fn) => {
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(fn, ms);
    };

    const tryDissolve = () => {
      if (hoveredRef.current) {
        schedule(2000, tryDissolve);
        return;
      }
      const sinceOther = Date.now() - lastDissolveRef.current;
      if (sinceOther < DISSOLVE_GAP_MS) {
        schedule(DISSOLVE_GAP_MS - sinceOther + 250, tryDissolve);
        return;
      }
      lastDissolveRef.current = Date.now();
      setPhase("out");
    };

    if (phase === "idle") {
      const extra = firstCycleRef.current ? initialDelayMs : 0;
      firstCycleRef.current = false;
      schedule(CYCLE_MIN_MS + Math.random() * CYCLE_JITTER_MS + extra, tryDissolve);
    } else if (phase === "out") schedule(1500, () => setPhase("gone"));
    else if (phase === "gone") schedule(500, () => setPhase("in"));
    else if (phase === "in") schedule(1600, () => setPhase("pulse"));
    else if (phase === "pulse") schedule(450, () => setPhase("idle"));

    return () => clearTimeout(timerRef.current);
  }, [phase, reduceMotion, initialDelayMs, lastDissolveRef]);

  const whole = phase === "idle" || phase === "pulse";
  const onLeft = side === "left";

  return (
    <div
      className={`fixed top-1/2 z-40 hidden -translate-y-1/2 md:block ${
        onLeft ? "left-3" : "right-3"
      }`}
    >
      {/* gentle floating bob */}
      <motion.div
        animate={reduceMotion ? {} : { y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.button
          type="button"
          aria-label="Join the waitlist — first month just $1"
          className="shaka-glow group relative block cursor-pointer"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          onHoverStart={() => {
            hoveredRef.current = true;
            /* mid-disintegrate → reform immediately */
            if (phase === "out" || phase === "gone") setPhase("in");
          }}
          onHoverEnd={() => {
            hoveredRef.current = false;
          }}
          onClick={() => {
            setPhase("pulse"); // celebration pulse
            scrollToHeroForm();
          }}
        >
          <div className="relative" style={{ width: W, height: H }}>
            {/* Whole hand — visible at rest, pulses on reform/click */}
            <motion.div
              className="absolute inset-0"
              style={{ visibility: whole ? "visible" : "hidden" }}
              animate={phase === "pulse" ? { scale: [1, 1.12, 1] } : { scale: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <HandImage />
              {/* metallic sheen sweeping across the hand every 6s, masked to its shape */}
              <div aria-hidden className="shaka-sheen-mask absolute inset-0">
                <div
                  className="shaka-shine absolute top-0 h-full"
                  style={{
                    left: -40,
                    width: 30,
                    background:
                      "linear-gradient(100deg, transparent, rgba(255,255,255,0.6), transparent)",
                  }}
                />
              </div>
              {/* flash of light when the hand snaps back together */}
              <motion.div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle, rgba(249,231,184,0.9) 0%, transparent 70%)",
                }}
                animate={
                  phase === "pulse"
                    ? { opacity: [0, 0.9, 0], scale: [0.7, 1.5, 1.7] }
                    : { opacity: 0, scale: 0.7 }
                }
                transition={{ duration: 0.45, ease: "easeOut" }}
              />
            </motion.div>

            {/* Fragment layer — 48 clipped tiles of the same hand image */}
            <motion.div
              className="absolute inset-0"
              style={{ visibility: whole ? "hidden" : "visible" }}
              initial={false}
              animate={phase}
            >
              {fragments.map((f, i) => (
                <motion.div
                  key={i}
                  custom={f}
                  variants={fragmentVariants}
                  className="absolute overflow-hidden"
                  style={{
                    left: f.col * CELL_W,
                    top: f.row * CELL_H,
                    width: CELL_W,
                    height: CELL_H,
                  }}
                >
                  <HandImage
                    style={{
                      position: "absolute",
                      left: -f.col * CELL_W,
                      top: -f.row * CELL_H,
                      maxWidth: "none",
                    }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          <span
            className="mt-1.5 block text-center font-display text-xs font-bold tracking-wide text-gold-300"
            style={{ textShadow: "0 0 10px rgba(233,189,85,0.8)" }}
          >
            Join Waitlist
          </span>

          {/* Hover tooltip — opens inward so it never leaves the viewport */}
          <span
            className={`pointer-events-none absolute top-1/2 w-max max-w-[160px] -translate-y-1/2 rounded-lg bg-space-950/95 px-3 py-1.5 text-[13px] font-bold text-white opacity-0 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur transition-all duration-300 group-hover:opacity-100 ${
              onLeft
                ? "left-full ml-3 group-hover:translate-x-1"
                : "right-full mr-3 group-hover:-translate-x-1"
            }`}
          >
            🤙 First Month Just $1!
          </span>
        </motion.button>
      </motion.div>
    </div>
  );
}

export default function FloatingWaitlistButtons() {
  const lastDissolveRef = useRef(0);

  return (
    <>
      <ShakaButton side="left" lastDissolveRef={lastDissolveRef} initialDelayMs={0} />
      <ShakaButton side="right" lastDissolveRef={lastDissolveRef} initialDelayMs={3500} />

      {/* Mobile: single fixed bottom bar instead of side hands */}
      <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
        <motion.button
          type="button"
          onClick={scrollToHeroForm}
          whileTap={{ scale: 0.98 }}
          className="waitlist-glow relative block h-14 w-full bg-gradient-to-r from-gold-300 via-gold-400 to-ember-400 text-center font-display text-base font-extrabold tracking-tight text-space-950"
        >
          <span className="btn-shimmer-3s" aria-hidden />
          <span className="relative">🤙 Join Waitlist — First Month $1</span>
        </motion.button>
      </div>
    </>
  );
}
