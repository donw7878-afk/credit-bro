"use client";

import { motion } from "framer-motion";
import { VIEWPORT, MotionLink } from "./motion";

const BUREAU_LOGOS = [
  { src: "/assets/experian.svg", alt: "Experian" },
  { src: "/assets/equifax.svg", alt: "Equifax" },
  { src: "/assets/transunion.svg", alt: "TransUnion" },
];

export default function Pricing() {
  return (
    <section id="pricing" className="metal-sheen grain relative overflow-hidden py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-2xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="text-center"
        >
          <p className="font-display text-sm font-bold tracking-[0.25em] text-gold-300 uppercase">
            Simple Pricing
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            The whole ecosystem. <br className="hidden sm:block" />
            One price.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.75, ease: "easeOut", delay: 0.15 }}
          className="shimmer-host mt-12 rounded-[28px] border border-gold-400/40 bg-[linear-gradient(165deg,#2c3140_0%,#20242f_50%,#191d25_100%)] p-8 text-center shadow-[0_30px_90px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(249,231,184,0.25)] sm:p-10"
        >
          <div className="flex flex-wrap items-end justify-center gap-x-4 gap-y-1">
            <span className="text-2xl font-semibold text-red-400/70 line-through decoration-red-500/80 decoration-2">
              $69.99
            </span>
            <span className="bg-gradient-to-r from-ember-300 via-ember-400 to-ember-600 bg-clip-text font-display text-6xl font-extrabold text-transparent sm:text-7xl">
              $49.99<span className="text-4xl">/mo</span>
            </span>
          </div>
          <p className="mt-3 text-sm font-bold tracking-wide text-gold-300">
            Founding Member Pricing — Limited Spots
          </p>
          <p className="mt-4 text-sm font-semibold text-white/60">
            While others charge the same for monitoring alone.
          </p>

          <div className="mx-auto mt-8 max-w-sm">
            <p className="text-[10px] font-bold tracking-[0.25em] text-white/50 uppercase">
              Reporting with all 3 bureaus
            </p>
            <div className="mt-3 flex items-center justify-center gap-3">
              {BUREAU_LOGOS.map((b) => (
                <span
                  key={b.alt}
                  className="flex h-11 flex-1 items-center justify-center rounded-lg bg-white px-3 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"
                >
                  <img src={b.src} alt={b.alt} className="max-h-6 w-auto max-w-full" />
                </span>
              ))}
            </div>
          </div>

          <MotionLink
            href="/waitlist"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="glow-ring-ember btn-shimmer relative mx-auto mt-9 block w-full max-w-md rounded-full bg-gradient-to-r from-ember-400 via-ember-500 to-ember-600 py-4.5 text-center font-display text-lg font-extrabold text-white shadow-[0_12px_44px_rgba(255,122,31,0.45)]"
          >
            Activate My Dashboard →
          </MotionLink>
          <p className="mt-5 text-xs font-medium tracking-wide text-white/40">
            No hard pull · Cancel anytime · 110% money-back guarantee
          </p>
        </motion.div>
      </div>
    </section>
  );
}
