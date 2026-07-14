"use client";

import { motion } from "framer-motion";
import { VIEWPORT, MotionLink } from "./motion";

const BUREAU_LOGOS = [
  { src: "/assets/experian.svg", alt: "Experian" },
  { src: "/assets/equifax.svg", alt: "Equifax" },
  { src: "/assets/transunion.svg", alt: "TransUnion" },
];

function BureauRow({ label = "Powered by" }) {
  return (
    <div className="mt-6">
      <p className="text-[10px] font-bold tracking-[0.25em] text-white/50 uppercase">{label}</p>
      <div className="mt-2.5 flex items-center gap-2.5">
        {BUREAU_LOGOS.map((b) => (
          <span key={b.alt} className="flex h-10 flex-1 items-center justify-center rounded-lg bg-white px-3 shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
            <img src={b.src} alt={b.alt} className="max-h-6 w-auto max-w-full" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── CARD 1 — The Complete Credit Bro Package (hero card) ── */

const PACKAGE_FEATURES = [
  {
    color: "text-teal-400",
    text: (
      <>
        <strong className="text-white">3-Bureau Credit Monitoring</strong> — 24/7 access,
        real-time score alerts, full report access always current
      </>
    ),
  },
  {
    color: "text-gold-300",
    text: (
      <>
        <strong className="text-white">Credit Bro Dispute Engine™ FREE</strong> — attorney-grade
        AI identifies inaccurate, outdated, incomplete or unverifiable items and helps you dispute
        them directly with the bureaus. No lawyer needed.
      </>
    ),
  },
  {
    color: "text-ember-400",
    text: (
      <>
        <strong className="text-white">Rent Reporting Tradeline</strong> — Report your monthly
        rent to all 3 major credit bureaus. Turn your biggest bill into positive credit history
        starting month one.
      </>
    ),
  },
  {
    color: "text-purple-400",
    text: (
      <>
        <strong className="text-white">Financial Progress Dashboard™</strong> with credit score
        simulator
      </>
    ),
  },
  {
    color: "text-live",
    text: (
      <>
        <strong className="text-white">Cancel anytime</strong> — no contracts
      </>
    ),
  },
];

function PackageCard() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
      whileHover={{ y: -8 }}
      className="shimmer-host relative flex flex-col rounded-[28px] border border-gold-400/45 bg-[linear-gradient(165deg,#2c3140_0%,#20242f_45%,#191d25_100%)] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(249,231,184,0.25),inset_0_0_60px_rgba(233,189,85,0.06)] lg:p-10"
    >
      {/* Gold corner glow accents */}
      <div aria-hidden className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gold-400/15 blur-3xl" />

      <span className="live-badge inline-flex w-fit items-center gap-2 rounded-full border border-live/60 bg-live/15 px-4 py-1.5 text-xs font-extrabold tracking-wider text-live">
        <span className="live-dot h-2.5 w-2.5 rounded-full bg-live shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
        ✅ Live Soon! — BEST VALUE
      </span>

      <h3 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white lg:text-4xl">
        The Complete Credit Bro Package
      </h3>
      <p className="mt-2 font-display text-lg font-bold text-teal-400">
        Monitor. Dispute. Build. All in one.
      </p>

      {/* Dramatic price display */}
      <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-1">
        <span className="text-xl font-semibold text-red-400/70 line-through decoration-red-500/80 decoration-2">
          $69.99/mo
        </span>
        <span className="bg-gradient-to-r from-ember-300 via-ember-400 to-ember-600 bg-clip-text font-display text-5xl font-extrabold text-transparent lg:text-6xl">
          $49.99<span className="text-3xl lg:text-4xl">/mo</span>
        </span>
      </div>
      <p className="mt-2 text-sm font-bold tracking-wide text-gold-300">
        Founding Member Pricing — Limited Spots
      </p>

      <BureauRow />

      {/* Vivid feature list */}
      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } } }}
        className="mt-7 space-y-3.5"
      >
        {PACKAGE_FEATURES.map((f, i) => (
          <motion.li
            key={i}
            variants={{
              hidden: { opacity: 0, x: -16 },
              show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: "easeOut" } },
            }}
            className="flex items-start gap-3 text-sm leading-relaxed text-white/85"
          >
            <span className={`mt-0.5 text-base font-extrabold ${f.color}`}>✓</span>
            <span>{f.text}</span>
          </motion.li>
        ))}
      </motion.ul>

      {/* Comparison callout */}
      <div className="mt-8 rounded-2xl bg-gradient-to-br from-gold-200 via-gold-300 to-gold-400 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
        <p className="font-display text-sm font-extrabold text-pewter-950">💡 How we compare:</p>
        <ul className="mt-2.5 space-y-1.5 text-[13px] leading-snug font-medium text-pewter-950/90">
          <li>
            <strong>DisputeBeast:</strong> $49.99/mo — monitoring + basic AI only
          </li>
          <li>
            <strong>Most credit apps:</strong> monitoring only + generic template letters that
            often get <strong>REJECTED</strong> by the bureaus
          </li>
          <li>
            <strong>Credit Bro:</strong> monitoring + powerful AI dispute tool + rent reporting
            tradeline — all for $49.99/mo
          </li>
        </ul>
        <p className="mt-3 font-display text-base font-extrabold text-pewter-950">
          You get 3x the value.
        </p>
      </div>

      {/* CTA */}
      <MotionLink
        href="/waitlist"
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="glow-ring-ember btn-shimmer relative mt-8 block w-full rounded-full bg-gradient-to-r from-ember-400 via-ember-500 to-ember-600 py-4.5 text-center font-display text-lg font-extrabold text-white shadow-[0_12px_44px_rgba(255,122,31,0.45)]"
      >
        Activate My Dashboard →
      </MotionLink>
    </motion.article>
  );
}

/* ── CARD 2 — What others offer (muted foil) ─────────────── */

const OTHERS_GAPS = [
  "Credit monitoring only — no AI intelligence",
  "Generic template dispute letters",
  "Letters often REJECTED by credit bureaus",
  "No rent reporting or credit building",
  "No Financial Progress Dashboard",
  "No real dispute guidance",
];

function OthersCard() {
  return (
    <motion.article
      initial={{ opacity: 0, x: -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.7, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="flex flex-col rounded-3xl border border-white/10 bg-[linear-gradient(170deg,#3a4150_0%,#2e3441_60%,#293040_100%)] p-7 opacity-90 shadow-[0_20px_60px_rgba(0,0,0,0.35)] lg:mt-10"
    >
      <span className="inline-flex w-fit items-center rounded-full border border-white/20 bg-white/8 px-3.5 py-1 text-[11px] font-bold tracking-[0.15em] text-white/60">
        WHAT OTHERS OFFER
      </span>

      <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white/90">
        Basic Credit Monitoring
      </h3>
      <p className="mt-1.5 text-sm font-semibold text-white/50">Most apps stop here.</p>

      <p className="mt-5 font-display text-2xl font-bold text-white/80">
        $29.99 – $49.99<span className="text-base font-semibold text-white/50">/mo</span>
      </p>

      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } }}
        className="mt-6 space-y-3"
      >
        {OTHERS_GAPS.map((g) => (
          <motion.li
            key={g}
            variants={{
              hidden: { opacity: 0, x: 16 },
              show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
            }}
            className="flex items-start gap-2.5 text-sm leading-relaxed text-white/55"
          >
            <span className="mt-0.5 font-bold text-red-400/70">✗</span>
            {g}
          </motion.li>
        ))}
      </motion.ul>

      <p className="mt-auto pt-7 font-display text-sm font-extrabold text-white/45">
        Same price. A fraction of the value.
      </p>
    </motion.article>
  );
}

/* ── CARD 3 — The Full Ecosystem (coming soon) ───────────── */

const ECOSYSTEM_FEATURES = [
  {
    color: "text-gold-300",
    text: (
      <>
        <strong className="text-white">Total Credit Mix™ Credit Builder Lines</strong> —
        bureau-approved credit lines reporting directly on your behalf
      </>
    ),
  },
  {
    color: "text-electric-400",
    text: (
      <>
        <strong className="text-white">Credit Bro Debit Card</strong> — spend daily, build credit
        daily
      </>
    ),
  },
  {
    color: "text-teal-400",
    text: <>Banking tools to strengthen your profile automatically</>,
  },
  {
    color: "text-purple-400",
    text: <>Everything works together in one Credit Ecosystem dashboard</>,
  },
  {
    color: "text-ember-400",
    text: <>Founding members get first access at launch</>,
  },
];

function EcosystemCard() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
      whileHover={{ y: -6 }}
      className="ring-border shimmer-host relative flex flex-col overflow-hidden rounded-3xl p-7 shadow-[0_30px_80px_rgba(0,0,0,0.55)] lg:mt-10"
      style={{ "--ring-bg": "#14171f" }}
    >
      {/* FOUNDING MEMBERS watermark — diagonal depth */}
      <p
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[24deg] font-display text-6xl font-extrabold tracking-widest whitespace-nowrap text-white/[0.05] select-none"
      >
        FOUNDING MEMBERS
      </p>

      <span
        className="ring-border-vivid inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs font-extrabold tracking-wider text-gold-200 [text-shadow:0_0_14px_rgba(233,189,85,0.65)]"
        style={{ "--ring-bg": "#14171f" }}
      >
        🚀 COMING SOON — FOUNDING MEMBERS FIRST
      </span>

      <h3 className="mt-4 bg-gradient-to-r from-gold-200 via-gold-400 to-ember-400 bg-clip-text font-display text-2xl font-extrabold tracking-tight text-transparent">
        The Full Credit Bro Ecosystem
      </h3>
      <p className="mt-1.5 font-display text-sm font-bold text-electric-400">
        Credit building at a whole new level.
      </p>

      {/* Floating debit card */}
      <motion.img
        src="/assets/credit-card-crop.png"
        alt="Credit Bro debit card"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="mx-auto mt-6 w-full max-w-[280px] -rotate-3 rounded-xl drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)]"
      />

      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } } }}
        className="mt-7 space-y-3"
      >
        {ECOSYSTEM_FEATURES.map((f, i) => (
          <motion.li
            key={i}
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
            }}
            className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85"
          >
            <span className={`mt-0.5 text-base font-extrabold ${f.color}`}>✦</span>
            <span>{f.text}</span>
          </motion.li>
        ))}
      </motion.ul>

      <MotionLink
        href="/waitlist"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="ring-border-vivid mt-7 block w-full rounded-full py-3.5 text-center font-display text-sm font-extrabold text-gold-200 [text-shadow:0_0_12px_rgba(233,189,85,0.5)] transition-colors hover:text-white"
        style={{ "--ring-bg": "#14171f" }}
      >
        Stay in the Ecosystem → Join the Waitlist
      </MotionLink>
    </motion.article>
  );
}

/* ── Section ─────────────────────────────────────────────── */

export default function ProductCards() {
  return (
    <section id="products" className="relative bg-mist-50 py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-mist-200/60 to-transparent"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-display text-sm font-bold tracking-[0.25em] text-gold-500 uppercase">
            The Ecosystem
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            One membership. <br className="hidden sm:block" />
            Every tool your credit needs.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-600">
            Fix. Build. Bank. Compare for yourself — then join the financial progression platform
            that actually does the work.
          </p>
        </motion.div>

        {/* Hero card holds the center at 1.4x width; supporting cards flank it */}
        <div className="mt-16 grid items-start gap-8 lg:grid-cols-[1fr_1.4fr_1fr]">
          <OthersCard />
          <PackageCard />
          <EcosystemCard />
        </div>
      </div>
    </section>
  );
}
