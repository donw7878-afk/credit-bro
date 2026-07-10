"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { label: "Products", href: "#products" },
  { label: "Dispute Engine", href: "#dispute-engine" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

/* Fixed navbar (~80px) + 20px breathing room */
const SCROLL_OFFSET = 100;

function scrollToAnchor(e, href) {
  if (!href?.startsWith("#")) return;
  const target = href === "#" ? null : document.querySelector(href);
  e.preventDefault();
  if (!target) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const top = target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
  window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-space-950/85 shadow-[0_8px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#"
          onClick={(e) => scrollToAnchor(e, "#")}
          className="font-display text-lg font-extrabold tracking-tight"
        >
          <span className="text-white">Credit</span>{" "}
          <span className="text-gold-gradient">Bro</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => scrollToAnchor(e, l.href)}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <motion.a
          href="#final-cta"
          onClick={(e) => scrollToAnchor(e, "#final-cta")}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 px-5 py-2 font-display text-sm font-bold text-space-950 shadow-[0_0_24px_rgba(233,189,85,0.35)]"
        >
          Get Started
        </motion.a>
      </nav>
    </motion.header>
  );
}
