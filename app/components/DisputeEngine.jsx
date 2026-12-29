"use client";

import { Fragment, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { VIEWPORT, CountUp } from "./motion";

const HEADLINE =
  "The Credit Bro Dispute Engine is the most powerful A.I. dispute brain on the planet. Hands down.";

const wordVariant = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: (i) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: "easeOut", delay: i * 0.07 },
  }),
};

function DealerVideo() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
    setPlaying(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      className="relative mx-auto w-full max-w-[420px] lg:max-w-[520px]"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[40px] bg-gradient-to-b from-gold-400/25 via-purple-500/15 to-electric-400/25 blur-3xl"
      />

      {/* Gradient border frame: gold → purple → electric blue */}
      <div className="relative rounded-[24px] bg-gradient-to-b from-gold-400 via-purple-500/70 to-electric-400 p-[2px] shadow-[0_40px_120px_rgba(0,0,0,0.6)]">
        {/* Native 1080x1602 portrait aspect — oversized vertical frame */}
        <div className="relative aspect-[1080/1602] overflow-hidden rounded-[22px] bg-pewter-950">
          <video
            ref={videoRef}
            src="https://creditbro-videos.b-cdn.net/dealer-movie.mov"
            playsInline
            loop
            preload="metadata"
            controls={playing}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Play overlay */}
          <AnimatePresence>
            {!playing && (
              <motion.button
                key="play-overlay"
                exit={{ opacity: 0, scale: 1.06, transition: { duration: 0.35 } }}
                onClick={start}
                aria-label="Play the Dispute Engine video"
                className="absolute inset-0 z-10 flex cursor-pointer flex-col items-center justify-center gap-4 bg-[radial-gradient(80%_70%_at_50%_40%,rgba(25,29,37,0.35),rgba(25,29,37,0.75))]"
              >
                <span className="glow-ring relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 via-gold-400 to-gold-500 shadow-[0_16px_50px_rgba(233,189,85,0.5)] transition-transform hover:scale-110">
                  <span className="ml-1.5 border-y-[16px] border-l-[26px] border-y-transparent border-l-white" />
                </span>
                <span className="font-display text-sm font-bold tracking-[0.25em] text-white/80 uppercase">
                  Click to Play
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default function DisputeEngine() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  /* Watermark drifts left at 0.2x scroll speed */
  const watermarkX = useTransform(scrollYProgress, [0, 1], ["4%", "-16%"]);

  const words = HEADLINE.split(" ");

  return (
    <section
      id="dispute-engine"
      ref={sectionRef}
      className="metal-sheen grain relative overflow-hidden py-28 sm:py-36"
    >
      {/* Watermark parallax text */}
      <motion.p
        aria-hidden
        style={{ x: watermarkX }}
        className="pointer-events-none absolute top-10 left-0 font-display text-[18vw] leading-none font-extrabold whitespace-nowrap text-white/[0.03] select-none"
      >
        DISPUTE ENGINE™
      </motion.p>

      {/* Reactor orb charging behind the content */}
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/3 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.20) 0%, rgba(45,212,191,0.10) 35%, rgba(233,189,85,0.05) 55%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[45fr_55fr]">
        {/* ── Left: copy, stats, CTA ── */}
        <div className="text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6 }}
            className="font-display text-sm font-bold tracking-[0.3em] text-electric-400 uppercase"
          >
            Included Free · Attorney-Grade AI
          </motion.p>

          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="mt-6 font-display text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl xl:text-5xl"
          >
            {words.map((word, i) => (
              <Fragment key={`${word}-${i}`}>
                <motion.span custom={i} variants={wordVariant} className="inline-block">
                  {word === "powerful" || word === "brain" ? (
                    <span className="text-gold-gradient">{word}</span>
                  ) : (
                    word
                  )}
                </motion.span>{" "}
              </Fragment>
            ))}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.7, ease: "easeOut", delay: words.length * 0.07 + 0.2 }}
            className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg lg:mx-0"
          >
            Included FREE with your Credit Bro monitoring membership — attorney-grade AI trained on
            every aspect of credit law. Challenge your{" "}
            <span className="font-semibold text-white">Credit Haters™</span> with intelligence.
          </motion.p>

          {/* Proof points count up */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            variants={{ show: { transition: { staggerChildren: 0.15, delayChildren: 0.4 } } }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-4 max-lg:mx-auto"
          >
            {[
              { value: 3, suffix: "", label: "Bureaus Challenged" },
              { value: 24, suffix: "/7", label: "Always Working" },
              { value: 0, prefix: "$", suffix: "", label: "Extra Cost — Ever", static: true },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                }}
                className="glass-dark rounded-2xl px-4 py-6 text-center"
              >
                <p className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  {stat.prefix}
                  {stat.static ? stat.value : <CountUp to={stat.value} duration={1.4} />}
                  <span className="text-electric-400">{stat.suffix}</span>
                </p>
                <p className="mt-1 text-[11px] font-semibold tracking-wider text-white/45 uppercase">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.6 }}
            className="mt-12"
          >
            <motion.a
              href="#final-cta"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-shimmer inline-block rounded-full bg-gradient-to-r from-electric-400 to-teal-400 px-9 py-4 font-display text-base font-bold text-space-950 shadow-[0_10px_50px_rgba(56,189,248,0.35)]"
            >
              Unlock the Dispute Engine™ — Free →
            </motion.a>
          </motion.div>
        </div>

        {/* ── Right: oversized vertical video ── */}
        <DealerVideo />
      </div>
    </section>
  );
}
