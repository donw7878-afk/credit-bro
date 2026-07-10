"use client";

import { motion } from "framer-motion";
import { VIEWPORT } from "./motion";

const COLUMNS = [
  {
    title: "Ecosystem",
    links: ["Credit Monitoring", "Rent Reporting", "Dispute Engine™", "Credit Builder Lines"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Contact"],
  },
  {
    title: "Resources",
    links: ["Blog", "Credit Guides", "Score Simulator", "Help Center"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "CROA Disclosure", "Accessibility"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-pewter-950 py-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-5 sm:px-8"
      >
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <p className="font-display text-xl font-extrabold tracking-tight">
              <span className="text-white">Credit</span>{" "}
              <span className="text-gold-gradient">Bro</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/45">
              The complete Credit Ecosystem. Fix. Build. Bank.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-display text-xs font-bold tracking-[0.2em] text-white/40 uppercase">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/55 transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/8 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/35">
            © {new Date().getFullYear()} Credit Bro · creditbro.credit · All rights reserved.
          </p>
          <p className="max-w-xl text-[11px] leading-relaxed text-white/25">
            Credit Bro is a credit ecosystem and financial progression platform. Individual
            results vary. Credit Bro does not guarantee specific score changes or outcomes.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
