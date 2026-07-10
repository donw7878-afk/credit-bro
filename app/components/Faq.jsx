"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { VIEWPORT } from "./motion";

const FAQS = [
  {
    q: "Is Credit Bro a credit repair company?",
    a: "No — Credit Bro is a complete Credit Ecosystem. Monitoring, the AI-powered Dispute Engine™, rent reporting, and (soon) Credit Builder Lines all work together as one financial progression platform. Fix. Build. Bank.",
  },
  {
    q: "Will signing up hurt my credit score?",
    a: "Not at all. Activating your dashboard uses a soft pull only — it never appears to lenders and has zero impact on your score.",
  },
  {
    q: "Is the Credit Bro Dispute Engine™ really free?",
    a: "Yes. The Dispute Engine™ is included free with your Credit Bro monitoring membership. It's attorney-grade AI trained on every aspect of credit law, and you'll never pay extra to use it.",
  },
  {
    q: "What are Credit Haters™?",
    a: "Credit Haters™ are the negative items sitting on your report — collections, late payments, inaccuracies — anything holding your score hostage. The Dispute Engine™ finds them and challenges them with intelligence.",
  },
  {
    q: "How does rent reporting help me?",
    a: "Your rent is likely your biggest monthly bill — and until now it built nothing. Credit Bro reports it to all 3 major bureaus, turning every on-time payment into positive history that strengthens your Total Credit Mix™. No landlord action required.",
  },
  {
    q: "What if it's not for me?",
    a: "Cancel anytime — no contracts, no hoops. And we stand behind the ecosystem with a 110% money-back guarantee.",
  },
];

function FaqItem({ q, a, isOpen, onToggle }) {
  return (
    <motion.div
      layout
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
      }}
      className="overflow-hidden rounded-2xl border border-ink-900/8 bg-white shadow-[0_4px_24px_rgba(11,18,38,0.04)]"
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-display text-base font-bold tracking-tight text-ink-900 sm:text-lg">
          {q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist-100 font-display text-xl font-bold text-ink-900"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <p className="px-6 pb-6 text-sm leading-relaxed text-ink-600 sm:text-base">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-mist-50 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="text-center"
        >
          <p className="font-display text-sm font-bold tracking-[0.25em] text-gold-500 uppercase">
            Questions
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            Everything you&apos;re wondering.
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="mt-12 space-y-4"
        >
          {FAQS.map((faq, i) => (
            <FaqItem
              key={faq.q}
              {...faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
