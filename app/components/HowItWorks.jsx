"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { VIEWPORT } from "./motion";

const STEPS = [
  {
    title: "Activate your dashboard",
    body: "Create your account in minutes. No hard pull, no credit impact — just a clear window into where you stand.",
  },
  {
    title: "See all 3 bureaus instantly",
    body: "Your full Experian, Equifax & TransUnion reports load into one premium dashboard, updated around the clock.",
  },
  {
    title: "The Credit Bro Dispute Engine™",
    body: "Attorney-grade AI scans every line of your reports and flags the negative items holding you back. Then writes the letters to dispute the misinformation, and drafts a custom plan of action to get it removed.",
  },
  {
    title: "Challenge with Enhanced A.I. Intelligence",
    body: "Launch 100% custom tailored, A.I.-crafted challenges to all 3 bureaus using an unmatched scope of knowledge and track every response in real time from your dashboard.",
  },
  {
    title: "Build your Total Credit Mix™",
    body: "Instantly boost your file by up to 84 points and get up to 24 months of back-dated history reported to all 3 bureaus by turning your rent into positive history today — and get first access to Credit Builder Lines as a founding member.",
  },
];

export default function HowItWorks() {
  const lineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start 0.75", "end 0.6"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="how-it-works" className="relative bg-mist-100 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-display text-sm font-bold tracking-[0.25em] text-electric-500 uppercase">
            How It Works
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            From where you are… <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-gold-500 via-gold-400 to-ember-500 bg-clip-text text-transparent">
              to where you want to be.
            </span>
          </h2>
        </motion.div>

        <div className="mt-20 grid items-center gap-16 lg:grid-cols-2">
          <div ref={lineRef} className="relative">
            {/* Connector line draws itself as you scroll */}
            <div className="absolute top-2 bottom-2 left-6 w-px bg-ink-900/10 sm:left-8" />
            <motion.div
              style={{ scaleY: lineScale }}
              className="absolute top-2 bottom-2 left-6 w-px origin-top bg-gradient-to-b from-electric-400 via-teal-400 to-gold-400 sm:left-8"
            />

          <ol className="space-y-14">
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative flex gap-6 pl-0 sm:gap-8">
                <motion.div
                  initial={{ opacity: 0, rotate: -10, scale: 0.8 }}
                  whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="shimmer-host shimmer-host-light relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(145deg,#f3d689_0%,#e9bd55_45%,#c8912e_100%)] font-display text-lg font-extrabold text-white shadow-[0_10px_34px_rgba(233,189,85,0.55),inset_0_1px_0_rgba(255,255,255,0.55)] [text-shadow:0_1px_3px_rgba(120,80,10,0.5)] sm:h-16 sm:w-16 sm:text-xl"
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                  className="pt-1 sm:pt-3"
                >
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink-900 sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-600 sm:text-base">
                    {step.body}
                  </p>
                </motion.div>
              </li>
            ))}
            </ol>
          </div>

          {/* Right: jumps-for-credit visual */}
          <motion.img
            src="/assets/jumps-for-credit.png"
            alt="Jumping for joy over credit progress"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="mx-auto max-h-[560px] w-full object-contain drop-shadow-[0_24px_48px_rgba(11,18,38,0.25)] lg:max-h-[720px]"
          />
        </div>
      </div>
    </section>
  );
}
