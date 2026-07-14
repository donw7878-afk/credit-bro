"use client";

import { motion } from "framer-motion";
import { VIEWPORT, MotionLink } from "./motion";

export default function FinalCta() {
  return (
    <section id="final-cta" className="metal-sheen grain relative overflow-hidden py-28 sm:py-40">
      {/* Slowly shifting background color wash — 6s loop */}
      <motion.div
        aria-hidden
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(60% 80% at 30% 50%, rgba(14,165,233,0.12), transparent 70%)",
            "radial-gradient(60% 80% at 70% 50%, rgba(233,189,85,0.12), transparent 70%)",
            "radial-gradient(60% 80% at 30% 50%, rgba(14,165,233,0.12), transparent 70%)",
          ],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="font-display text-4xl leading-tight font-extrabold tracking-tight text-white sm:text-6xl"
        >
          Your financial future is <span className="text-gold-gradient">still being written.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="mt-5 text-lg text-white/60"
        >
          And the next chapter starts right now.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.35 }}
          className="mt-12 flex justify-center"
        >
          <MotionLink
            href="/waitlist"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="glow-ring btn-shimmer relative rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 px-10 py-5 font-display text-lg font-bold text-space-950 shadow-[0_15px_60px_rgba(233,189,85,0.45)]"
          >
            Get Started Today →
          </MotionLink>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-8 text-xs font-medium tracking-wide text-white/40"
        >
          No hard pull · Cancel anytime · 110% money-back guarantee
        </motion.p>
      </div>
    </section>
  );
}
