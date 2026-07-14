"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CountUp, MotionLink } from "./motion";
import HeroSignupForm from "./HeroSignupForm";

const HEADLINE = ["Fix Your Past.", "Build Your Future.", "Bank Daily."];

const TRUST_ITEMS = [
  "No Hard Pull",
  "Cancel Anytime",
  "AI Dispute Included Free",
  "110% Money-Back Guarantee",
];

const lineVariant = {
  hidden: { opacity: 0, y: 50 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut", delay: i * 0.2 },
  }),
};

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  /* Dashboard card moves at 0.6x scroll speed → lags by 0.4x */
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 260]);

  return (
    <section
      ref={sectionRef}
      className="metal-sheen grain relative overflow-hidden pt-20 pb-16"
    >
      {/* Living aurora background */}
      <motion.div
        aria-hidden
        className="absolute -top-1/4 left-1/2 h-[120vh] w-[120vw] -translate-x-1/2 opacity-70"
        style={{
          background:
            "radial-gradient(42% 38% at 30% 40%, rgba(14,165,233,0.22), transparent 70%), radial-gradient(36% 32% at 72% 30%, rgba(233,189,85,0.14), transparent 70%), radial-gradient(40% 40% at 55% 75%, rgba(45,212,191,0.10), transparent 70%)",
        }}
        animate={{
          x: ["-50%", "-46%", "-54%", "-50%"],
          y: ["0%", "4%", "-3%", "0%"],
          scale: [1, 1.06, 1.02, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Star-field grain */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 20% 30%, rgba(255,255,255,0.5) 0, transparent 100%), radial-gradient(1px 1px at 60% 70%, rgba(255,255,255,0.35) 0, transparent 100%), radial-gradient(1.5px 1.5px at 80% 20%, rgba(255,255,255,0.4) 0, transparent 100%), radial-gradient(1px 1px at 40% 85%, rgba(255,255,255,0.3) 0, transparent 100%), radial-gradient(1px 1px at 90% 55%, rgba(255,255,255,0.35) 0, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-start gap-x-16 gap-y-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ── Left: copy ── */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/70"
          >
            <span className="live-dot inline-block h-2 w-2 rounded-full bg-live" />
            THE COMPLETE CREDIT ECOSYSTEM — Live Soon!
          </motion.div>

          <h1 className="font-display text-[2.6rem] leading-[1.05] font-extrabold tracking-tight sm:text-6xl lg:text-[4.2rem]">
            {HEADLINE.map((line, i) => (
              <motion.span
                key={line}
                custom={i}
                variants={lineVariant}
                initial="hidden"
                animate="show"
                className={`block ${
                  i === 0
                    ? "text-chrome-gradient"
                    : i === 1
                      ? "text-gold-gradient"
                      : "text-white"
                }`}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 1.0 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
          >
            Credit Bro is a complete Credit Ecosystem — 3-bureau monitoring, a{" "}
            <span className="font-semibold text-white">FREE AI-powered dispute engine</span>, and
            credit-building tools designed to take you from where you are… to where you want to be.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 1.25 } } }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MotionLink
              href="/waitlist"
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                show: {
                  opacity: 1,
                  scale: 1,
                  transition: { type: "spring", stiffness: 200, damping: 20 },
                },
              }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-shimmer rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 px-8 py-4 font-display text-base font-bold text-space-950 shadow-[0_10px_44px_rgba(233,189,85,0.4)]"
            >
              Activate My Dashboard →
            </MotionLink>
            <motion.a
              href="#how-it-works"
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                show: {
                  opacity: 1,
                  scale: 1,
                  transition: { type: "spring", stiffness: 200, damping: 20 },
                },
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border border-white/20 bg-white/5 px-8 py-4 font-display text-base font-semibold text-white backdrop-blur transition-colors hover:border-white/40"
            >
              See How It Works
            </motion.a>
          </motion.div>

          {/* Inline early-access capture */}
          <HeroSignupForm />

          {/* Trust strip — slides in left to right */}
          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1.7 } } }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2"
          >
            {TRUST_ITEMS.map((item) => (
              <motion.li
                key={item}
                variants={{
                  hidden: { opacity: 0, x: -24 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
                }}
                className="flex items-center gap-2 text-xs font-medium tracking-wide text-white/50"
              >
                <span className="text-teal-400">✓</span> {item}
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* ── Right: brand logo + floating dashboard card w/ parallax ── */}
        <div className="flex flex-col">
          {/* Brand statement — wordmark high in the top right */}
          <motion.img
            src="/assets/logo.png"
            alt="Credit Bro"
            initial={{ opacity: 0, y: -20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="-mt-6 mb-2 hidden w-42 self-end drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)] md:block lg:w-54 xl:w-60"
          />

          <motion.div style={{ y: parallaxY }} className="relative mx-auto mt-25 w-full max-w-md">
            <motion.div
              initial={{ opacity: 0, x: 60, rotate: 3 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 90, damping: 18, delay: 0.6 }}
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                {/* Mascot gripping the top edge of the dashboard card */}
                <motion.img
                  src="/assets/logo-peek-crop.png"
                  alt="Credit Bro mascot peeking over the dashboard"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut", delay: 1.3 }}
                  className="pointer-events-none absolute -top-[104px] left-1/2 z-10 w-60 -translate-x-1/2 drop-shadow-[0_14px_28px_rgba(0,0,0,0.5)] sm:w-64"
                />
                <div className="glass-dark shimmer-host rounded-3xl p-6 shadow-[0_40px_120px_rgba(0,0,0,0.6)]">
                  <DashboardMock />
                </div>
              </motion.div>
            </motion.div>

            {/* Glow beneath the card */}
            <div
              aria-hidden
              className="absolute -inset-8 -z-10 rounded-full bg-electric-500/20 blur-3xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DashboardMock() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-white/40 uppercase">
            Financial Progress Score™
          </p>
          <p className="mt-1 font-display text-5xl font-extrabold text-white">
            <CountUp from={580} to={762} duration={2.2} delay={1.2} />
          </p>
        </div>
        <div className="rounded-full border border-live/40 bg-live/10 px-3 py-1 text-[10px] font-bold tracking-wide text-live">
          +182 SIMULATED
        </div>
      </div>

      {/* Gauge */}
      <div className="mt-5">
        <svg viewBox="0 0 200 14" className="w-full">
          <rect x="0" y="4" width="200" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
          <motion.rect
            x="0"
            y="4"
            height="6"
            rx="3"
            fill="url(#heroGaugeGrad)"
            initial={{ width: 0 }}
            animate={{ width: 152 }}
            transition={{ duration: 2.2, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <defs>
            <linearGradient id="heroGaugeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="60%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#e9bd55" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 3 bureau breakdown */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          { name: "Experian", score: 758 },
          { name: "Equifax", score: 762 },
          { name: "TransUnion", score: 766 },
        ].map((b) => (
          <div
            key={b.name}
            className="rounded-xl border border-white/10 bg-white/5 p-3 text-center"
          >
            <p className="text-[9px] font-semibold tracking-wider text-white/40 uppercase">
              {b.name}
            </p>
            <p className="mt-1 font-display text-lg font-bold text-white">{b.score}</p>
          </div>
        ))}
      </div>

      {/* Next Best Action */}
      <div className="mt-4 rounded-xl border border-gold-400/25 bg-gradient-to-r from-gold-400/10 to-transparent p-4">
        <p className="text-[9px] font-bold tracking-[0.2em] text-gold-300 uppercase">
          Next Best Action
        </p>
        <p className="mt-1 text-sm text-white/80">
          2 Credit Haters™ detected — let the Dispute Engine™ challenge them.
        </p>
      </div>
    </div>
  );
}
