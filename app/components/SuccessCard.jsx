"use client";

import { motion } from "framer-motion";

export default function SuccessCard({ email, large = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`shimmer-host relative overflow-hidden rounded-3xl border border-gold-400/35 bg-[linear-gradient(165deg,#2c3140_0%,#20242f_50%,#191d25_100%)] text-center shadow-[0_30px_90px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(249,231,184,0.25)] ${
        large ? "p-10 sm:p-14" : "p-8 sm:p-10"
      }`}
    >
      {/* Warm gold wash behind the checkmark */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(233,189,85,0.14),transparent_70%)]"
      />

      <div className="relative">
        <svg
          viewBox="0 0 72 72"
          fill="none"
          aria-hidden
          className={`mx-auto ${large ? "h-24 w-24" : "h-20 w-20"}`}
          style={{ filter: "drop-shadow(0 0 16px rgba(233,189,85,0.55))" }}
        >
          <motion.circle
            cx="36"
            cy="36"
            r="32"
            stroke="#e9bd55"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          />
          <motion.path
            d="M22 37.5 L32 47.5 L50 25.5"
            stroke="#f3d689"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.75 }}
          />
        </svg>

        <h3
          className={`mt-5 font-display font-extrabold tracking-tight text-white ${
            large ? "text-4xl sm:text-5xl" : "text-3xl"
          }`}
        >
          You&rsquo;re in. 🎉
        </h3>
        <p
          className={`mt-2 font-display font-semibold text-gold-300 ${large ? "text-lg" : "text-base"}`}
        >
          Welcome to the Credit Bro ecosystem.
        </p>
        <p
          className={`mx-auto mt-4 max-w-md leading-relaxed text-white/70 ${
            large ? "text-base" : "text-sm"
          }`}
        >
          Your first month is locked in at <span className="font-bold text-white">$1</span>.
          We&rsquo;ll send your early access details to{" "}
          <span className="font-semibold text-gold-200">{email}</span>. Get ready — your financial
          future is about to change.
        </p>
        <p className="mt-5 text-xs font-medium tracking-wide text-white/40">
          Check your inbox for a confirmation email.
        </p>
      </div>
    </motion.div>
  );
}
