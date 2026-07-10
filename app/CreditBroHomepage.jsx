"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView as fmUseInView, AnimatePresence, useMotionValue, animate as fmAnimate, useScroll, useTransform } from "framer-motion";

/* ══════════════════════════════════════════════════════════
   CREDIT BRO — Homepage  (Claude.ai → Claude Code handoff)
   ──────────────────────────────────────────────────────────
   BUILT:
   ✓ Manifesto section  — sky blue bg, 40 sparkles, logo,
       3-line headline, handwriting "the most powerful",
       Find out why, 110% guarantee
   ✓ Hero section       — Fix/Build/Bank headline, dashboard
       preview card, mascot peek image
   ✓ Video section      — cinematic dark container, play btn
   ✓ Fix/Build/Bank     — 3 glass cards
   ✓ How It Works       — 5-step timeline
   ✓ AI Dispute section — chat UI, feature list
   ✓ Pricing section    — $49.99 card, bureau logos
   ✓ FAQ section        — accordion, Credit Bro highlighted
   ✓ Final CTA          — dark section
   ✓ Footer             — 4-column links

   ASSETS NEEDED in /public/assets/:
   • Credit Bro Logo Peek over.png  (mascot peeking)
   • experian.svg
   • equifax.svg
   • transunion.svg

   LOGO: embedded as base64 (LOGO_B64 constant)
   Replace with: src="/assets/Final_1_Credit_Bro_Logo.png"
   once a truly transparent PNG is available.

   NEXT PHASES (continue in Claude Code):
   → Phase 2: Onboarding flow + quiz + checkout (Stripe)
   → Phase 3: Dashboard shell + Progress Score
   → Phase 4: AI assistant panel
   → Phase 5: Dispute flow + letter drafts
   → Phase 6: Supabase auth + user profiles
══════════════════════════════════════════════════════════ */

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800;900&family=Caveat:wght@700&family=Pacifico&family=Playfair+Display:ital,wght@1,700;1,900&display=swap');`;

/* ── PALETTE ─────────────────────────────────────────────── */
const C = {
  bg:        "#F4F7FB",
  bg2:       "#EEF4FA",
  bg3:       "#E8F0F7",
  dark:      "#0D1B2A",
  card:      "#FFFFFF",
  border:    "rgba(13,27,42,0.08)",
  text:      "#0B132B",
  textSub:   "#4A5568",
  orange:    "#FF9F1C",
  orangeG:   "linear-gradient(135deg, #FF8A00 0%, #FFB703 100%)",
  blue:      "#3AAED8",
  purple:    "#7B61FF",
};

/* ── NAV LINKS ───────────────────────────────────────────── */
const LOGO_PEEK_SRC = "/assets/Credit Bro Logo Peek over.png";

const NAV_LINKS = [
  { label:"How It Works", href:"#how-it-works" },
  { label:"AI Dispute",   href:"#ai-dispute"   },
  { label:"Pricing",      href:"#pricing"       },
  { label:"FAQ",          href:"#faq"           },
  { label:"Dashboard",    href:"#dashboard"     },
];

/* ── DATA ────────────────────────────────────────────────── */
const TRUST_ITEMS = [
  { icon:"🛡️", label:"AI-Powered Tools"               },
  { icon:"📊", label:"3-Bureau Monitoring"             },
  { icon:"📈", label:"Progress Tracking"               },
  { icon:"✦",  label:"AI Dispute Assistance Free"      },
];

const FIX_BUILD_BANK = [
  { tag:"FIX",   color:C.blue,   bg:"rgba(58,174,216,0.08)",  border:"rgba(58,174,216,0.18)",  headline:"Identify & Dispute Your Credit Haters™",        body:"Before anything else, you need to know what's on your report. Our 3-bureau monitoring shows you exactly what's working against you. Then our FREE AI Dispute Engine goes to work — challenging inaccurate, outdated, or unverifiable items directly with the bureaus. No lawyer. No extra fees. Just intelligent, guided action.", cta:"Start Disputing Free →" },
  { tag:"BUILD", color:C.orange, bg:"rgba(255,159,28,0.08)",  border:"rgba(255,159,28,0.18)",  headline:"Build Your Total Credit Mix™",                  body:"Removing negatives is only half the battle. Building the right foundation is the other half. Start today with Rent Reporting — turning your monthly rent into positive credit history across all 3 bureaus.", cta:"Activate Rent Reporting →" },
  { tag:"BANK",  color:C.purple, bg:"rgba(123,97,255,0.08)",  border:"rgba(123,97,255,0.18)",  headline:"Your Credit Ecosystem™, All In One Place",       body:"Credit Bro is a complete Credit Ecosystem designed to take you from where you are, wherever you are… to where you want to be. Monitor your profile, dispute your Credit Haters™, build your Total Credit Mix™, and track your financial progress — all in one dashboard. And we're just getting started…", cta:"Join the Ecosystem →" },
];

const STEPS = [
  { n:"01", title:"Create Your Account",   body:"Sign up in minutes. No hard pull. No SSN required to start."                                   },
  { n:"02", title:"Connect Monitoring",    body:"Securely connect your 3-bureau credit monitoring to power your dashboard."                     },
  { n:"03", title:"Receive AI Insights",   body:"Our AI analyzes your profile and surfaces personalized progression opportunities."             },
  { n:"04", title:"Launch Review Actions", body:"AI-assisted dispute guidance helps you request investigations on questionable items."           },
  { n:"05", title:"Track Your Progress",   body:"Watch your Financial Progress Score™ move as your profile strengthens over time."             },
];

const FAQS = [
  { q:"Is Credit Bro a credit repair company?",     a:"No. Credit Bro is a credit monitoring membership that includes AI-powered dispute assistance free. Customers pay for monitoring access, dashboard intelligence, score insights, and financial progression tools — not credit repair services." },
  { q:"What is AI Dispute Assistance?",             a:"An AI-powered tool included free with your membership that helps you identify items on your credit report that may be inaccurate, outdated, incomplete, or unverifiable — and guides you through requesting an investigation with the bureaus." },
  { q:"Does Credit Bro guarantee score increases?", a:"No. We never promise or guarantee specific outcomes. Credit Bro provides monitoring, education, AI insights, and dispute assistance — your results depend on many factors outside our control." },
  { q:"What is the Financial Progress Score™?",     a:"Credit Bro's proprietary progress metric that tracks your financial momentum across monitoring connection, milestone completions, review activity, and account health — not just your credit score." },
  { q:"Can I cancel anytime?",                      a:"Yes. Cancel anytime from your dashboard with no penalty. Your monitoring and AI tools remain active through the end of your billing period." },
  { q:"What's included in Credit Bro Complete™?",  a:"3-bureau credit monitoring, score insights and alerts, the Financial Progress Dashboard™, AI-powered recommendations, AI Dispute Assistant (free), credit-building tools, and access to the full Credit Bro ecosystem." },
];

const MILESTONES = [
  { label:"Monitoring Connected",      done:true  },
  { label:"First AI Insight Reviewed", done:true  },
  { label:"First Review Launched",     done:true  },
  { label:"30-Day Momentum Streak",    done:false },
  { label:"Utilization Below 30%",     done:false },
];

/* ── HOOKS ───────────────────────────────────────────────── */
function useInView(threshold = 0.10) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ── ANIMATION VARIANTS ──────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, ease: "easeOut", delay },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.55, ease: "easeOut", delay },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: (delay = 0) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

const slideInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: (delay = 0) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (delay = 0) => ({
    opacity: 1, scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

/* Fix/Build/Bank cards — scale + fade up with 0.15s stagger */
const cardStaggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.05 } },
};
const cardStaggerItem = {
  hidden: { opacity: 0, y: 60, scale: 0.92 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

/* How It Works steps — slide in from left with 0.2s stagger */
const stepContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2, delayChildren: 0.05 } },
};
const stepItem = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

/* FAQ items — fade up 30px with 0.1s stagger */
const faqContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const faqItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

/* Manifesto headline lines — stagger each line 0.2s */
const manifestoLineContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2, delayChildren: 0.1 } },
};
const manifestoLineItem = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

/* ── PRIMITIVES ──────────────────────────────────────────── */
function SectionHeadline({ children, style = {} }) {
  const ref = useRef(null);
  const inView = fmUseInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.h2
      ref={ref}
      style={style}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.h2>
  );
}

function Fade({ children, delay = 0, up = 60, style: ext = {}, className = "" }) {
  const ref = useRef(null);
  const inView = fmUseInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={ext}
      initial={{ opacity: 0, y: up }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: up }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

/* Light card */
function Card({ children, style = {}, className = "", onClick, hover = false }) {
  return (
    <div className={`${className} ${hover ? "cb-card-hover" : ""}`} onClick={onClick} style={{
      background: C.card,
      border: `1px solid ${C.border}`,
      borderRadius: 20,
      boxShadow: "0 2px 16px rgba(13,27,42,0.06), 0 1px 0 rgba(255,255,255,0.9) inset",
      ...style,
    }}>{children}</div>
  );
}

/* Dark glass card (for dark sections) */
function DarkCard({ children, glow, style = {}, className = "" }) {
  return (
    <div className={className} style={{
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(255,255,255,0.10)",
      borderRadius: 20,
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      boxShadow: glow ? `0 0 60px ${glow}, inset 0 1px 0 rgba(255,255,255,0.07)` : "inset 0 1px 0 rgba(255,255,255,0.06)",
      ...style,
    }}>{children}</div>
  );
}

/* CTA Button */
function CTAButton({ children, variant = "primary", onClick, style = {} }) {
  const base = { display:"inline-flex", alignItems:"center", gap:8, padding:"14px 28px", borderRadius:12, fontWeight:700, fontSize:15, cursor:"pointer", border:"none", transition:"all 0.22s ease", fontFamily:"inherit", letterSpacing:"-0.2px", ...style };
  if (variant === "primary") return (
    <button onClick={onClick} style={{ ...base, background: C.orangeG, color:"#fff", boxShadow:"0 4px 24px rgba(255,138,0,0.35), inset 0 1px 0 rgba(255,255,255,0.2)" }}
      onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 10px 36px rgba(255,138,0,0.48)";}}
      onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 4px 24px rgba(255,138,0,0.35), inset 0 1px 0 rgba(255,255,255,0.2)";}}
    >{children}</button>
  );
  if (variant === "outline") return (
    <button onClick={onClick} style={{ ...base, background:"transparent", color:C.text, border:`1.5px solid ${C.border}`, boxShadow:"0 1px 4px rgba(13,27,42,0.06)" }}
      onMouseEnter={e=>{e.currentTarget.style.background="rgba(13,27,42,0.04)";}}
      onMouseLeave={e=>{e.currentTarget.style.background="transparent";}}
    >{children}</button>
  );
  // ghost (for dark sections)
  return (
    <button onClick={onClick} style={{ ...base, background:"rgba(255,255,255,0.08)", color:"#fff", border:"1px solid rgba(255,255,255,0.14)" }}
      onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.13)"}
      onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.08)"}
    >{children}</button>
  );
}

/* Orange gradient text */
const OG = ({ children }) => (
  <span style={{ background: C.orangeG, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>{children}</span>
);

/* Handwriting orange — used only for "the most powerful" in manifesto */
const OGScript = ({ children }) => (
  <span style={{
    fontFamily:"'Caveat', cursive",
    fontWeight:700,
    fontSize:"1.28em",
    background:"linear-gradient(120deg, #D45E00 0%, #E87800 50%, #C85000 100%)",
    WebkitBackgroundClip:"text",
    WebkitTextFillColor:"transparent",
    backgroundClip:"text",
    letterSpacing:"0.04em",
    display:"inline-block",
    padding:"0 4px 4px 2px",
    lineHeight:1.3,
    transform:"rotate(-1deg)",
    transformOrigin:"center bottom",
  }}>{children}</span>
);

/* Smooth scroll util */
const goTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior:"smooth" });


function LogoWordmark({ size = 34, dark = true }) {
  return (
    <div style={{ display:"inline-flex", alignItems:"baseline", gap:4, lineHeight:1, whiteSpace:"nowrap" }}>
      <span style={{
        fontFamily:"'Pacifico','Sora',cursive",
        fontSize:size,
        color: dark ? C.text : "#fff",
        letterSpacing:"-1px",
        textShadow: dark ? "0 2px 10px rgba(13,27,42,0.08)" : "0 2px 12px rgba(0,0,0,0.18)",
      }}>Credit</span>
      <span style={{
        fontFamily:"'Pacifico','Sora',cursive",
        fontSize:size,
        background:C.orangeG,
        WebkitBackgroundClip:"text",
        WebkitTextFillColor:"transparent",
        backgroundClip:"text",
        letterSpacing:"-1px",
      }}>Bro</span>
    </div>
  );
}

/* ── NAVBAR ──────────────────────────────────────────────── */
function Navbar({ onCTA }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:100,
      background: scrolled ? "rgba(244,247,251,0.94)" : "rgba(244,247,251,0.70)",
      backdropFilter:"blur(24px)", WebkitBackdropFilter:"blur(24px)",
      borderBottom: `1px solid ${scrolled ? C.border : "transparent"}`,
      transition:"all 0.3s ease", padding:"0 5%",
    }}>
      <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:68 }}>
        {/* Official Credit Bro logo — no background */}
        <div style={{ display:"flex", alignItems:"center" }}>
          <img
            src="/assets/Final_1_Credit_Bro_Logo.png"
            alt="Credit Bro"
            style={{ height:52, width:"auto", objectFit:"contain" }}
          />
        </div>
        {/* Nav links */}
        <div className="cb-navlinks" style={{ display:"flex", alignItems:"center", gap:32 }}>
          {NAV_LINKS.map(l => (
            <a key={l.label} href={l.href} onClick={e=>{e.preventDefault();goTo(l.href);}}
              style={{ color:C.textSub, fontSize:14, fontWeight:500, textDecoration:"none", transition:"color 0.2s" }}
              onMouseEnter={e=>e.currentTarget.style.color=C.text}
              onMouseLeave={e=>e.currentTarget.style.color=C.textSub}
            >{l.label}</a>
          ))}
        </div>
        {/* Actions */}
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <a href="#" style={{ color:C.textSub, fontSize:14, fontWeight:500, textDecoration:"none" }}>Log In</a>
          <CTAButton onClick={onCTA} style={{ padding:"10px 22px", fontSize:14 }}>Get Started</CTAButton>
        </div>
      </div>
    </nav>
  );
}

/* ── MANIFESTO SECTION ───────────────────────────────────── */
function Sparkle({ top, left, size = 8, delay = 0, opacity = 0.75 }) {
  return (
    <span
      className="cb-sparkle"
      style={{
        position:"absolute", top, left, width:size, height:size,
        opacity,
        animationDelay:`${delay}s`,
      }}
    />
  );
}

function ManifestoSection() {
  const ref = useRef(null);
  const sectionRef = useRef(null);
  const inView = fmUseInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  return (
    <section ref={sectionRef} style={{
      background:"transparent",
      padding:"118px 3% 66px", textAlign:"center", position:"relative", overflow:"hidden",
      borderBottom:`1px solid rgba(200,200,100,0.18)`,
    }}>
      {/* Parallax background */}
      <motion.div style={{ position:"absolute", top:"-20%", left:0, right:0, bottom:"-20%", background:"linear-gradient(135deg, #FFFFF5 0%, #FFFFCC 40%, #FFFFD6 70%, #FFFFE8 100%)", y:bgY, pointerEvents:"none" }} />
      {/* Ambient glows */}
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(circle at 15% 25%, rgba(255,255,255,0.6), transparent 35%), radial-gradient(circle at 85% 20%, rgba(255,159,28,0.10), transparent 32%), radial-gradient(circle at 50% 85%, rgba(255,220,50,0.12), transparent 38%)", pointerEvents:"none" }} />
      <div className="cb-shimmer-ribbon" />
      {/* ── SPARKLE FIELD — 40 stars ── */}
      <Sparkle top="4%"  left="3%"   size={12} delay={0}    opacity={0.9} />
      <Sparkle top="7%"  left="12%"  size={7}  delay={0.4}  opacity={0.7} />
      <Sparkle top="3%"  left="22%"  size={10} delay={1.1}  opacity={0.8} />
      <Sparkle top="9%"  left="33%"  size={6}  delay={0.7}  opacity={0.65} />
      <Sparkle top="5%"  left="45%"  size={14} delay={0.2}  opacity={0.95} />
      <Sparkle top="8%"  left="57%"  size={8}  delay={1.5}  opacity={0.75} />
      <Sparkle top="4%"  left="68%"  size={11} delay={0.9}  opacity={0.85} />
      <Sparkle top="7%"  left="78%"  size={6}  delay={0.3}  opacity={0.7} />
      <Sparkle top="3%"  left="88%"  size={13} delay={1.8}  opacity={0.9} />
      <Sparkle top="6%"  left="96%"  size={8}  delay={0.6}  opacity={0.75} />
      <Sparkle top="18%" left="2%"   size={9}  delay={1.2}  opacity={0.8} />
      <Sparkle top="15%" left="18%"  size={14} delay={0}    opacity={1.0} />
      <Sparkle top="22%" left="29%"  size={7}  delay={0.8}  opacity={0.7} />
      <Sparkle top="17%" left="42%"  size={10} delay={2.0}  opacity={0.8} />
      <Sparkle top="20%" left="55%"  size={6}  delay={0.5}  opacity={0.65} />
      <Sparkle top="16%" left="66%"  size={13} delay={1.3}  opacity={0.9} />
      <Sparkle top="23%" left="77%"  size={8}  delay={0.1}  opacity={0.75} />
      <Sparkle top="18%" left="90%"  size={11} delay={1.7}  opacity={0.85} />
      <Sparkle top="35%" left="5%"   size={10} delay={2.2}  opacity={0.8} />
      <Sparkle top="38%" left="15%"  size={7}  delay={0.6}  opacity={0.7} />
      <Sparkle top="42%" left="25%"  size={13} delay={1.4}  opacity={0.9} />
      <Sparkle top="36%" left="38%"  size={6}  delay={0.9}  opacity={0.65} />
      <Sparkle top="40%" left="62%"  size={9}  delay={1.9}  opacity={0.8} />
      <Sparkle top="37%" left="74%"  size={12} delay={0.3}  opacity={0.85} />
      <Sparkle top="43%" left="85%"  size={7}  delay={2.4}  opacity={0.7} />
      <Sparkle top="40%" left="95%"  size={10} delay={0.7}  opacity={0.8} />
      <Sparkle top="57%" left="3%"   size={11} delay={1.0}  opacity={0.85} />
      <Sparkle top="60%" left="13%"  size={8}  delay={0.4}  opacity={0.75} />
      <Sparkle top="55%" left="26%"  size={14} delay={2.1}  opacity={0.95} />
      <Sparkle top="62%" left="38%"  size={6}  delay={0.8}  opacity={0.65} />
      <Sparkle top="58%" left="52%"  size={10} delay={1.6}  opacity={0.85} />
      <Sparkle top="63%" left="65%"  size={7}  delay={0.2}  opacity={0.7} />
      <Sparkle top="56%" left="78%"  size={13} delay={2.3}  opacity={0.9} />
      <Sparkle top="61%" left="92%"  size={9}  delay={1.1}  opacity={0.8} />
      <Sparkle top="76%" left="7%"   size={8}  delay={0.5}  opacity={0.75} />
      <Sparkle top="80%" left="20%"  size={12} delay={1.8}  opacity={0.9} />
      <Sparkle top="74%" left="35%"  size={7}  delay={2.6}  opacity={0.7} />
      <Sparkle top="78%" left="52%"  size={11} delay={0.9}  opacity={0.85} />
      <Sparkle top="82%" left="70%"  size={9}  delay={1.4}  opacity={0.8} />
      <Sparkle top="77%" left="87%"  size={14} delay={0.1}  opacity={0.95} />

      <motion.div ref={ref} style={{ position:"relative", zIndex:1 }} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} custom={0}>

        <div style={{ maxWidth:1300, margin:"0 auto", width:"100%" }}>

          {/* TOP ROW: two-column — text left, logo right */}
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"center", gap:48, flexWrap:"wrap" }}>

            {/* LEFT — eyebrow + headline + "Find out why" inline */}
            <div style={{ flex:"1 1 600px", textAlign:"left", minWidth:320 }}>

              {/* Eyebrow pill */}
              <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.7)", border:"1px solid rgba(255,159,28,0.5)", borderRadius:100, padding:"7px 18px", marginBottom:24, boxShadow:"0 8px 28px rgba(180,160,20,0.10)" }}>
                <span style={{ width:7, height:7, borderRadius:"50%", background:C.orange, animation:"cb-pulse 2s infinite" }} />
                <span style={{ color:C.orange, fontSize:12, fontWeight:800, letterSpacing:"0.09em" }}>THE CREDIT BRO DISPUTE ENGINE</span>
              </div>

              {/* Headline — 3 exact lines, word-spacing spreads each line wide */}
              <motion.h1
                style={{
                  fontFamily:"'Sora', sans-serif",
                  fontSize:"clamp(24px, 3.6vw, 48px)",
                  fontWeight:900,
                  lineHeight:1.25,
                  letterSpacing:"-0.5px",
                  wordSpacing:"0.18em",
                  color:"#1A1400",
                  marginBottom:22,
                }}
                variants={manifestoLineContainer}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
              >
                <motion.span style={{ display:"block" }} variants={manifestoLineItem}>The Credit Bro Dispute Engine</motion.span>
                <motion.span style={{ display:"block" }} variants={manifestoLineItem}>is <OGScript>the most powerful</OGScript> A.I.</motion.span>
                <motion.span style={{ display:"block" }} variants={manifestoLineItem}>dispute brain on the planet… Hands down.</motion.span>
              </motion.h1>

              {/* "Find out why" */}
              <a href="#ai-dispute" onClick={e=>{e.preventDefault();goTo("#ai-dispute");}}
                style={{ display:"inline-flex", alignItems:"center", gap:10, color:"#1A1400", fontSize:16, fontWeight:800, textDecoration:"underline", textUnderlineOffset:4 }}>
                Find out why
                <span style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", width:28, height:28, borderRadius:"50%", background:C.orangeG, color:"#fff", fontSize:13, textDecoration:"none", boxShadow:"0 6px 18px rgba(255,138,0,0.25)" }}>→</span>
              </a>

            </div>

            {/* RIGHT — logo + Guarantee stacked beneath */}
            <div style={{ flex:"0 0 auto", display:"flex", flexDirection:"column", alignItems:"center", gap:14 }}>
              <img
                src="/assets/Final_1_Credit_Bro_Logo.png"
                alt="Credit Bro"
                style={{ height:"clamp(180px, 22vw, 300px)", width:"auto", objectFit:"contain" }}
              />

              {/* Guarantee — directly under logo */}
              <div style={{ display:"inline-flex", alignItems:"center", gap:9, background:"rgba(255,255,255,0.75)", border:"1px solid rgba(180,160,20,0.25)", borderRadius:100, padding:"9px 18px", boxShadow:"0 10px 28px rgba(140,120,0,0.10)" }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L3 6.5V12c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V6.5L12 2Z" fill="url(#sg2)"/>
                  <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs><linearGradient id="sg2" x1="3" y1="2" x2="21" y2="23" gradientUnits="userSpaceOnUse"><stop stopColor="#FF8A00"/><stop offset="1" stopColor="#FFB703"/></linearGradient></defs>
                </svg>
                <span style={{ color:"#1A1400", fontSize:13, fontWeight:800 }}>110% Money-Back Guarantee</span>
              </div>
            </div>

          </div>

          {/* BOTTOM — centered body copy spanning full width */}
          <div style={{ marginTop:36, textAlign:"center" }}>
            <p style={{ color:"#3D3200", fontSize:"clamp(13px, 1.3vw, 15.5px)", lineHeight:1.78, maxWidth:1100, margin:"0 auto", fontWeight:500 }}>
              With your paid 3 bureau credit monitoring, you get the 100% FREE Credit Bro Dispute Engine™—an enterprise, attorney-grade level A.I. trained on every aspect of credit law to help you get rid of the credit-haters haunting your credit report!
            </p>
          </div>

        </div>
      </motion.div>
    </section>
  );
}

/* ── HERO ────────────────────────────────────────────────── */
function HeroSection({ onCTA }) {
  const [count, setCount] = useState(614);
  useEffect(() => {
    const t = setTimeout(() => {
      let v = 614;
      const id = setInterval(() => {
        v += Math.floor(Math.random() * 3) + 1;
        if (v >= 762) { setCount(762); clearInterval(id); return; }
        setCount(v);
      }, 18);
      return () => clearInterval(id);
    }, 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <section style={{ background: C.bg2, padding:"80px 5% 100px", position:"relative", overflow:"hidden" }}>
      {/* Subtle section top border */}
      <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(90deg, transparent, ${C.border} 50%, transparent)` }} />
      {/* Ambient glows */}
      <div style={{ position:"absolute", top:"-10%", left:"-5%", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle, rgba(255,159,28,0.07) 0%, transparent 70%)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:"20%", right:"-5%", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle, rgba(58,174,216,0.07) 0%, transparent 70%)", pointerEvents:"none" }} />

      <div style={{ maxWidth:1200, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center", position:"relative" }} className="cb-hero-grid">

        {/* LEFT */}
        <div>
          <Fade>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(58,174,216,0.09)", border:"1px solid rgba(58,174,216,0.18)", borderRadius:100, padding:"6px 14px", marginBottom:28 }}>
              <span style={{ width:6, height:6, borderRadius:"50%", background:C.blue, animation:"cb-pulse 2s infinite" }} />
              <span style={{ color:C.blue, fontSize:12, fontWeight:700, letterSpacing:"0.07em" }}>AI-POWERED FINANCIAL PROGRESSION</span>
            </div>
          </Fade>

          {/* Hero headline — each sentence on own line, first word orange */}
          <Fade delay={0.07}>
            <h2 style={{ fontSize:"clamp(40px,5vw,64px)", fontWeight:900, lineHeight:1.12, letterSpacing:"-2px", marginBottom:28 }}>
              <span style={{ display:"block" }}><OG>Fix</OG>{" "}<span style={{ color:C.text }}>Your Past.</span></span>
              <span style={{ display:"block" }}><OG>Build</OG>{" "}<span style={{ color:C.text }}>Your Future.</span></span>
              <span style={{ display:"block" }}><OG>Bank</OG>{" "}<span style={{ color:C.text }}>Daily.</span></span>
            </h2>
          </Fade>

          <Fade delay={0.12}>
            <p style={{ color:C.textSub, fontSize:18, lineHeight:1.7, marginBottom:36, maxWidth:460 }}>
              <OG>Credit Bro</OG> combines 3-bureau monitoring, AI-powered insights, and financial progression tools in one intelligent platform — so you always know what to do next.
            </p>
          </Fade>

          <Fade delay={0.16}>
            <div style={{ display:"flex", gap:14, flexWrap:"wrap", marginBottom:40 }}>
              <CTAButton onClick={onCTA}>Activate My Dashboard ↗</CTAButton>
              <CTAButton variant="outline">▶ See How It Works</CTAButton>
            </div>
          </Fade>

          <Fade delay={0.20}>
            <div style={{ display:"flex", flexWrap:"wrap", gap:20 }}>
              {TRUST_ITEMS.map(t => (
                <div key={t.label} style={{ display:"flex", alignItems:"center", gap:7 }}>
                  <span style={{ fontSize:12 }}>{t.icon}</span>
                  <span style={{ color:C.textSub, fontSize:12, fontWeight:500 }}>{t.label}</span>
                </div>
              ))}
            </div>
          </Fade>
        </div>

        {/* RIGHT — Dashboard card + mascot peek */}
        <Fade delay={0.10}>
          <div style={{ position:"relative" }}>

            {/* MASCOT PEEKING — actual uploaded image */}
            <div style={{
              position:"absolute",
              top:-90,
              right:-10,
              zIndex:10,
              pointerEvents:"none",
              filter:"drop-shadow(0 8px 20px rgba(13,27,42,0.18))",
            }}>
              <img
                src={LOGO_PEEK_SRC}
                alt="Credit Bro mascot"
                style={{ width:220, height:"auto", objectFit:"contain" }}
              />
            </div>

            {/* Dashboard card — subtle infinite float */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
            <Card style={{ padding:26, position:"relative", zIndex:1 }}>
              {/* Score header */}
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
                <div>
                  <div style={{ color:C.textSub, fontSize:10, fontWeight:700, letterSpacing:"0.1em", marginBottom:5 }}>FINANCIAL PROGRESS SCORE™</div>
                  <div style={{ display:"flex", alignItems:"baseline", gap:10 }}>
                    <span style={{ fontSize:50, fontWeight:900, color:C.text, letterSpacing:"-3px", fontVariantNumeric:"tabular-nums" }}>{count}</span>
                    <span style={{ color:"#22C55E", fontSize:14, fontWeight:700 }}>+38 pts</span>
                  </div>
                  <div style={{ color:C.textSub, fontSize:12, marginTop:2 }}>You're building strong momentum.</div>
                </div>
                <div style={{ width:58, height:58, borderRadius:"50%", background:`conic-gradient(${C.orange} 0% 72%, ${C.bg3} 72%)`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <div style={{ width:44, height:44, borderRadius:"50%", background:C.card, display:"flex", alignItems:"center", justifyContent:"center", color:C.orange, fontWeight:900, fontSize:12 }}>72%</div>
                </div>
              </div>
              {/* Progress bar */}
              <div style={{ marginBottom:18 }}>
                <div style={{ height:5, background:C.bg3, borderRadius:99, overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${((count-300)/550)*100}%`, background: C.orangeG, borderRadius:99, transition:"width 0.1s" }} />
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", marginTop:4 }}>
                  <span style={{ color:C.textSub, fontSize:10 }}>300</span>
                  <span style={{ color:C.textSub, fontSize:10 }}>850</span>
                </div>
              </div>
              {/* Next Best Action */}
              <div style={{ background:"rgba(58,174,216,0.07)", border:"1px solid rgba(58,174,216,0.16)", borderRadius:12, padding:"12px 14px", marginBottom:14 }}>
                <div style={{ color:C.blue, fontSize:10, fontWeight:800, letterSpacing:"0.12em", marginBottom:4 }}>NEXT BEST ACTION</div>
                <div style={{ color:C.text, fontSize:12, lineHeight:1.6 }}>Credit Bro identified a potential review opportunity on Account #4872. Reviewing this may strengthen your profile.</div>
                <div style={{ marginTop:8, color:C.blue, fontSize:12, fontWeight:700, cursor:"pointer" }}>Review Now →</div>
              </div>
              {/* Bureau scores */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:14 }}>
                {[["Equifax","762",C.blue],["TransUnion","766",C.purple],["Experian","760",C.orange]].map(([b,s,c])=>(
                  <div key={b} style={{ background:C.bg, borderRadius:10, padding:"10px 6px", textAlign:"center", border:`1px solid ${C.border}` }}>
                    <div style={{ color:c, fontWeight:900, fontSize:18 }}>{s}</div>
                    <div style={{ color:C.textSub, fontSize:9, marginTop:2 }}>{b}</div>
                  </div>
                ))}
              </div>
              {/* Milestones */}
              <div>
                <div style={{ color:C.textSub, fontSize:9, fontWeight:700, letterSpacing:"0.12em", marginBottom:9 }}>MILESTONES</div>
                <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                  {MILESTONES.map(m=>(
                    <div key={m.label} style={{ display:"flex", alignItems:"center", gap:9 }}>
                      <div style={{ width:17, height:17, borderRadius:"50%", border:m.done?"none":`2px solid ${C.border}`, background:m.done?"linear-gradient(135deg,#22C55E,#16A34A)":"transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                        {m.done && <span style={{ color:"#fff", fontSize:9, fontWeight:900 }}>✓</span>}
                      </div>
                      <span style={{ color:m.done?C.text:C.textSub, fontSize:11 }}>{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
            </motion.div>

            {/* Free badge */}
            <div style={{ position:"absolute", bottom:-16, left:20, background: C.orangeG, borderRadius:100, padding:"7px 16px", color:"#fff", fontWeight:700, fontSize:11, boxShadow:"0 4px 16px rgba(255,138,0,0.35)", zIndex:5 }}>
              AI Dispute Assistance Free ✦
            </div>
          </div>
        </Fade>
      </div>
    </section>
  );
}

/* ── VIDEO SECTION ───────────────────────────────────────── */
function VideoSection() {
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  return (
    <section style={{ background: C.dark, padding:"90px 5%", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:800, height:500, borderRadius:"50%", background:"radial-gradient(circle, rgba(255,159,28,0.08) 0%, transparent 70%)", pointerEvents:"none" }} />
      <div style={{ maxWidth:980, margin:"0 auto", position:"relative" }}>
        <div style={{ textAlign:"center", marginBottom:44 }}>
          <Fade><div style={{ color:C.orange, fontSize:11, fontWeight:700, letterSpacing:"0.16em", marginBottom:14 }}>PRODUCT REVEAL</div></Fade>
          <SectionHeadline style={{ fontSize:"clamp(26px,3.5vw,42px)", fontWeight:800, color:"#fff", letterSpacing:"-1.5px", marginBottom:12 }}>
            See <OG>Credit Bro</OG> In Action
          </SectionHeadline>
          <Fade delay={0.15}><p style={{ color:"rgba(255,255,255,0.5)", fontSize:16, maxWidth:500, margin:"0 auto" }}>
            Watch how our AI-powered platform helps identify opportunities, take action, and build momentum.
          </p></Fade>
        </div>
        <Fade delay={0.1}>
          <div
            onMouseEnter={()=>setHovered(true)}
            onMouseLeave={()=>setHovered(false)}
            onClick={()=>setPlaying(!playing)}
            style={{
              position:"relative", borderRadius:24, overflow:"hidden", cursor:"pointer", aspectRatio:"16/9",
              background:"linear-gradient(135deg,#111E3C 0%,#0D1B2A 100%)",
              boxShadow:`0 0 ${hovered?80:50}px rgba(255,159,28,${hovered?0.22:0.12}), 0 0 0 1px rgba(255,255,255,0.07)`,
              transition:"box-shadow 0.35s ease",
            }}>
            {/* Placeholder UI scene */}
            <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <div style={{ width:"70%", maxWidth:480 }}>
                <DarkCard style={{ padding:22 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                    <div>
                      <div style={{ color:"rgba(255,255,255,0.3)", fontSize:9, letterSpacing:"0.1em", marginBottom:3 }}>FINANCIAL PROGRESS SCORE™</div>
                      <div style={{ color:"#fff", fontSize:30, fontWeight:900, letterSpacing:"-1.5px" }}>762 <span style={{ color:"#22C55E", fontSize:13 }}>+44</span></div>
                    </div>
                    <div style={{ width:44, height:44, borderRadius:"50%", background:`conic-gradient(${C.orange} 0% 72%, rgba(255,255,255,0.07) 72%)`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <div style={{ width:32, height:32, borderRadius:"50%", background:"#0D1B2A", display:"flex", alignItems:"center", justifyContent:"center", color:C.orange, fontWeight:900, fontSize:10 }}>72%</div>
                    </div>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:7 }}>
                    {[["EQ","762",C.blue],["TU","766",C.purple],["EX","760",C.orange]].map(([k,v,c])=>(
                      <div key={k} style={{ background:"rgba(255,255,255,0.04)", borderRadius:8, padding:"8px 5px", textAlign:"center" }}>
                        <div style={{ color:c, fontWeight:900, fontSize:14 }}>{v}</div>
                        <div style={{ color:"rgba(255,255,255,0.25)", fontSize:8, marginTop:2 }}>{k}</div>
                      </div>
                    ))}
                  </div>
                </DarkCard>
              </div>
            </div>
            <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(13,27,42,0.5) 0%, transparent 50%)", pointerEvents:"none" }} />

            {/* Play button */}
            {!playing && (
              <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <div style={{ width:80, height:80, borderRadius:"50%", background: hovered?"rgba(255,159,28,0.95)":"rgba(255,159,28,0.85)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow: hovered?"0 0 60px rgba(255,159,28,0.6), 0 0 0 22px rgba(255,159,28,0.11)":"0 0 40px rgba(255,159,28,0.4), 0 0 0 16px rgba(255,159,28,0.08)", transform: hovered?"scale(1.08)":"scale(1)", transition:"all 0.3s ease" }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="white" style={{ marginLeft:3 }}><path d="M8 5.14v14l11-7-11-7z"/></svg>
                </div>
              </div>
            )}
            {playing && (
              <div style={{ position:"absolute", inset:0, background:"rgba(13,27,42,0.82)", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:12 }}>
                <div style={{ color:"rgba(255,255,255,0.5)", fontSize:15 }}>Video player loads here</div>
                <button onClick={e=>{e.stopPropagation();setPlaying(false);}} style={{ background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.14)", color:"#fff", padding:"8px 20px", borderRadius:8, cursor:"pointer", fontFamily:"inherit", fontSize:13 }}>✕ Close</button>
              </div>
            )}
            <div style={{ position:"absolute", bottom:18, left:18, display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ width:7, height:7, borderRadius:"50%", background:C.orange, animation:"cb-pulse 2s infinite" }} />
              <span style={{ color:"rgba(255,255,255,0.55)", fontSize:12, fontWeight:500 }}>Credit Bro — AI Dispute Engine Demo</span>
            </div>
          </div>
        </Fade>
      </div>
    </section>
  );
}

/* ── FIX / BUILD / BANK ──────────────────────────────────── */
function FixBuildBankSection() {
  return (
    <section style={{ background: C.bg, padding:"100px 5%", position:"relative" }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(90deg, transparent, ${C.border} 50%, transparent)` }} />
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:60 }}>
          <Fade><div style={{ color:C.orange, fontSize:11, fontWeight:700, letterSpacing:"0.16em", marginBottom:12 }}>THE CREDIT BRO METHOD</div></Fade>
          <SectionHeadline style={{ fontSize:"clamp(30px,4vw,48px)", fontWeight:900, color:C.text, letterSpacing:"-1.5px", lineHeight:1.1, marginBottom:14 }}>Fix. Build. Bank.</SectionHeadline>
          <Fade delay={0.15}><p style={{ color:C.textSub, fontSize:17, maxWidth:500, margin:"0 auto" }}>Three layers of financial progression, working together in one intelligent platform.</p></Fade>
        </div>
        <motion.div
          style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:22 }}
          variants={cardStaggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {FIX_BUILD_BANK.map((item) => (
            <motion.div key={item.tag} variants={cardStaggerItem}>
              <Card hover style={{ padding:34, height:"100%", cursor:"default" }} className="cb-card-lift">
                <div style={{ display:"inline-block", background:item.bg, border:`1px solid ${item.border}`, borderRadius:10, padding:"9px 22px", marginBottom:18 }}>
                  <span style={{ color:item.color, fontSize:15, fontWeight:800, letterSpacing:"0.14em" }}>{item.tag}</span>
                </div>
                <h3 style={{ color:C.text, fontSize:21, fontWeight:700, letterSpacing:"-0.5px", marginBottom:12, lineHeight:1.25 }}>{item.headline}</h3>
                <p style={{ color:C.textSub, fontSize:15, lineHeight:1.72, marginBottom:22 }}>{item.body}</p>
                <div style={{ display:"inline-block", color:item.color, fontSize:16, fontWeight:700, cursor:"pointer", background:item.bg, border:`1.5px solid ${item.border}`, borderRadius:10, padding:"12px 22px", marginTop:4 }}>{item.cta}</div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ── HOW IT WORKS ────────────────────────────────────────── */
function HowItWorksSection() {
  return (
    <section id="how-it-works" style={{ background: C.bg3, padding:"100px 5%", position:"relative" }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(90deg, transparent, ${C.border} 50%, transparent)` }} />
      <div style={{ maxWidth:860, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:60 }}>
          <Fade><div style={{ color:C.blue, fontSize:11, fontWeight:700, letterSpacing:"0.16em", marginBottom:12 }}>YOUR PROGRESSION JOURNEY</div></Fade>
          <SectionHeadline style={{ fontSize:"clamp(28px,4vw,46px)", fontWeight:900, color:C.text, letterSpacing:"-1.5px" }}>How <OG>Credit Bro</OG> Works</SectionHeadline>
        </div>
        <div style={{ position:"relative" }}>
          <div style={{ position:"absolute", left:27, top:40, bottom:40, width:2, background:`linear-gradient(180deg,${C.orange},${C.blue},${C.purple})`, opacity:0.2, borderRadius:2 }} />
          <motion.div
            variants={stepContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {STEPS.map((step) => (
              <motion.div key={step.n} variants={stepItem} style={{ display:"flex", gap:24, padding:"18px 0", alignItems:"flex-start" }}>
                <div style={{ width:54, height:54, borderRadius:"50%", flexShrink:0, background:C.card, border:`1.5px solid ${C.border}`, boxShadow:"0 2px 8px rgba(13,27,42,0.06)", display:"flex", alignItems:"center", justifyContent:"center", color:C.orange, fontWeight:900, fontSize:14, position:"relative", zIndex:1 }}>{step.n}</div>
                <Card style={{ flex:1, padding:"18px 22px" }}>
                  <div style={{ color:C.text, fontWeight:700, fontSize:16, marginBottom:6 }}>{step.title}</div>
                  <div style={{ color:C.textSub, fontSize:14, lineHeight:1.65 }}>{step.body}</div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── AI SECTION ──────────────────────────────────────────── */
function AISection() {
  const msgs = [
    { r:"ai",   t:"I found 3 accounts that may contain information worth reviewing. One item shows a balance discrepancy across bureaus." },
    { r:"user", t:"What should I do about the balance discrepancy?" },
    { r:"ai",   t:"This inconsistency may be worth requesting an investigation on. I can prepare AI-assisted language to help you submit a formal review request to the bureau. Want me to get started?" },
    { r:"user", t:"Yes, let's do it." },
    { r:"ai",   t:"Analyzing the account reporting pattern... I'll have a draft ready for your review in a moment." },
  ];
  return (
    <section id="ai-dispute" style={{ background: C.dark, padding:"100px 5%", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"-10%", left:"-5%", width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle, rgba(123,97,255,0.09) 0%, transparent 70%)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:"-5%", right:"5%", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle, rgba(255,159,28,0.07) 0%, transparent 70%)", pointerEvents:"none" }} />
      <div style={{ maxWidth:1200, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center", position:"relative" }} className="cb-two-col">
        <div>
          <div>
            <Fade><div style={{ color:C.purple, fontSize:11, fontWeight:700, letterSpacing:"0.16em", marginBottom:14 }}>AI DISPUTE ASSISTANT</div></Fade>
            <SectionHeadline style={{ fontSize:"clamp(26px,3.5vw,42px)", fontWeight:900, color:"#fff", letterSpacing:"-1.5px", lineHeight:1.15, marginBottom:18 }}>
              Intelligent dispute guidance.<br/><span style={{ color:C.purple }}>Included free.</span>
            </SectionHeadline>
            <Fade delay={0.15}><p style={{ color:"rgba(255,255,255,0.52)", fontSize:16, lineHeight:1.72, marginBottom:26 }}>
              Our AI reviews your credit report for information that may be inaccurate, outdated, incomplete, or unverifiable — then guides you through requesting a correction.
            </p></Fade>
            <motion.div
              style={{ display:"flex", flexDirection:"column", gap:13 }}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {["Reviews all 3 bureaus for inconsistencies","AI-assisted investigation request language","Live tracking of your review status","Post-review progression guidance"].map(f=>(
                <motion.div key={f} variants={staggerItem} style={{ display:"flex", gap:11, alignItems:"flex-start" }}>
                  <div style={{ width:20, height:20, borderRadius:"50%", background:"rgba(123,97,255,0.15)", border:"1px solid rgba(123,97,255,0.28)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:2 }}>
                    <span style={{ color:C.purple, fontSize:10, fontWeight:900 }}>✓</span>
                  </div>
                  <span style={{ color:"rgba(255,255,255,0.68)", fontSize:15, lineHeight:1.5 }}>{f}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
        <Fade delay={0.14}>
          <DarkCard glow="rgba(123,97,255,0.15)" style={{ padding:22 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18, paddingBottom:15, borderBottom:"1px solid rgba(255,255,255,0.07)" }}>
              <div style={{ width:32, height:32, borderRadius:"50%", background:`linear-gradient(135deg,${C.purple},#5A45D0)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>✦</div>
              <div>
                <div style={{ color:"rgba(255,255,255,0.9)", fontWeight:700, fontSize:14 }}>Credit Bro AI</div>
                <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                  <span style={{ width:6, height:6, borderRadius:"50%", background:"#22C55E" }} />
                  <span style={{ color:"rgba(255,255,255,0.3)", fontSize:11 }}>Active</span>
                </div>
              </div>
            </div>
            <motion.div
              style={{ display:"flex", flexDirection:"column", gap:10 }}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {msgs.map((m,i)=>(
                <motion.div key={i} variants={staggerItem} style={{ display:"flex", justifyContent:m.r==="user"?"flex-end":"flex-start" }}>
                  <div style={{ maxWidth:"82%", background:m.r==="ai"?"rgba(123,97,255,0.10)":"rgba(255,159,28,0.10)", border:m.r==="ai"?"1px solid rgba(123,97,255,0.16)":"1px solid rgba(255,159,28,0.18)", borderRadius:m.r==="ai"?"4px 14px 14px 14px":"14px 4px 14px 14px", padding:"9px 13px", color:"rgba(255,255,255,0.82)", fontSize:13, lineHeight:1.55 }}>{m.t}</div>
                </motion.div>
              ))}
            </motion.div>
            <div style={{ marginTop:14, background:"rgba(255,255,255,0.03)", borderRadius:10, padding:"9px 13px", display:"flex", justifyContent:"space-between", alignItems:"center", border:"1px solid rgba(255,255,255,0.07)" }}>
              <span style={{ color:"rgba(255,255,255,0.22)", fontSize:13 }}>Ask your AI anything...</span>
              <div style={{ width:28, height:28, borderRadius:"50%", background: C.orangeG, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                <span style={{ color:"#fff", fontSize:12, fontWeight:900 }}>↑</span>
              </div>
            </div>
          </DarkCard>
        </Fade>
      </div>
    </section>
  );
}

/* ── BUREAU LOGOS — actual brand assets ──────────────────── */
function BureauLogos() {
  return (
    <div style={{ marginBottom:22, paddingBottom:18, borderBottom:`1px solid ${C.border}` }}>
      <div style={{ color:C.textSub, fontSize:9, fontWeight:700, letterSpacing:"0.12em", marginBottom:12, textAlign:"center" }}>MONITORING POWERED BY</div>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:0, flexWrap:"nowrap" }}>

        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"8px 20px", borderRight:`1px solid ${C.border}` }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:40 }}>
            <img src="/assets/experian.svg" alt="Experian" style={{ height:36, width:"auto", objectFit:"contain", display:"block", verticalAlign:"middle" }} />
          </div>
        </div>

        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"8px 20px", borderRight:`1px solid ${C.border}` }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:40 }}>
            <img src="/assets/equifax.svg" alt="Equifax" style={{ height:28, width:"auto", objectFit:"contain", display:"block", verticalAlign:"middle" }} />
          </div>
        </div>

        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"8px 20px" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:40 }}>
            <img src="/assets/transunion.svg" alt="TransUnion" style={{ height:36, width:"auto", objectFit:"contain", display:"block", verticalAlign:"middle", transform:"translateY(-12px)" }} />
          </div>
        </div>

      </div>
    </div>
  );
}

/* ── PRICING ─────────────────────────────────────────────── */
function PricingSection({ onCTA }) {
  return (
    <section id="pricing" style={{ background: C.bg2, padding:"100px 5%", position:"relative" }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(90deg, transparent, ${C.border} 50%, transparent)` }} />
      <div style={{ position:"absolute", top:"30%", left:"50%", transform:"translateX(-50%)", width:700, height:500, borderRadius:"50%", background:"radial-gradient(ellipse, rgba(255,159,28,0.06) 0%, transparent 70%)", pointerEvents:"none" }} />
      <div style={{ maxWidth:600, margin:"0 auto", textAlign:"center", position:"relative" }}>
        <Fade><div style={{ color:C.orange, fontSize:11, fontWeight:700, letterSpacing:"0.16em", marginBottom:12 }}>FOUNDING MEMBER PRICING</div></Fade>
        <SectionHeadline style={{ fontSize:"clamp(28px,4vw,46px)", fontWeight:900, color:C.text, letterSpacing:"-1.5px", marginBottom:12 }}>One Plan. Everything Included.</SectionHeadline>
        <Fade delay={0.15}><p style={{ color:C.textSub, fontSize:16, marginBottom:44 }}>No tiers. No upsells. Everything you need to progress financially.</p></Fade>
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
        >
          <Card style={{ padding:"42px 36px", position:"relative", boxShadow:"0 8px 48px rgba(13,27,42,0.10), 0 1px 0 rgba(255,255,255,0.9) inset" }}>
            {/* Founding badge */}
            <div style={{ position:"absolute", top:-15, left:"50%", transform:"translateX(-50%)", background: C.orangeG, borderRadius:100, padding:"6px 22px", color:"#fff", fontWeight:800, fontSize:11, whiteSpace:"nowrap", boxShadow:"0 4px 16px rgba(255,138,0,0.38)" }}>
              ✦ Founding Member Offer — Limited Spots
            </div>

            <BureauLogos />

            {/* Price */}
            <div style={{ marginBottom:4 }}>
              <span style={{ color:C.textSub, fontSize:15, textDecoration:"line-through" }}>$69.99/mo</span>
            </div>
            <div style={{ display:"flex", alignItems:"baseline", gap:4, justifyContent:"center", marginBottom:6 }}>
              <span style={{ fontSize:68, fontWeight:900, color:C.text, letterSpacing:"-4px" }}>$49</span>
              <span style={{ fontSize:22, fontWeight:700, color:C.textSub }}>.99<span style={{ fontSize:14 }}>/mo</span></span>
            </div>
            <div style={{ color:C.textSub, fontSize:13, marginBottom:32 }}>Cancel anytime. No contracts.</div>

            <div style={{ textAlign:"left", marginBottom:32, display:"flex", flexDirection:"column", gap:11 }}>
              {[
                "3-Bureau Credit Monitoring",
                "Score Insights & Real-Time Alerts",
                "Financial Progress Dashboard™",
                "AI-Powered Recommendations",
                "AI Dispute Assistant — Included Free",
                "Review Opportunity Tracking",
                "Credit-Building Recommendations",
                "Future Credit Bro Ecosystem Access",
              ].map(f => (
                <div key={f} style={{ display:"flex", gap:12, alignItems:"center" }}>
                  <span style={{ color:"#22C55E", fontSize:14, flexShrink:0 }}>✓</span>
                  <span style={{ color:C.text, fontSize:14 }}>{f}</span>
                </div>
              ))}
            </div>

            <CTAButton onClick={onCTA} style={{ width:"100%", justifyContent:"center", padding:"17px 28px", fontSize:16 }}>
              Activate My Dashboard →
            </CTAButton>
            <div style={{ color:C.textSub, fontSize:12, marginTop:14 }}>
              Secure checkout · Encrypted monitoring connection · Cancel anytime
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

/* Helper — splits text on "Credit Bro" and wraps each instance in OG */
function highlightCB(text) {
  const parts = text.split("Credit Bro");
  return parts.map((part, i) => (
    <span key={i}>{part}{i < parts.length - 1 && <OG>Credit Bro</OG>}</span>
  ));
}

/* ── FAQ ─────────────────────────────────────────────────── */
function FAQSection() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" style={{ background: C.bg3, padding:"80px 5%", position:"relative" }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(90deg, transparent, ${C.border} 50%, transparent)` }} />
      <div style={{ maxWidth:720, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:50 }}>
          <Fade><div style={{ color:C.blue, fontSize:11, fontWeight:700, letterSpacing:"0.16em", marginBottom:12 }}>GOT QUESTIONS</div></Fade>
          <SectionHeadline style={{ fontSize:"clamp(26px,3.5vw,42px)", fontWeight:900, color:C.text, letterSpacing:"-1.5px" }}>Common Questions</SectionHeadline>
        </div>
        <motion.div
          style={{ display:"flex", flexDirection:"column", gap:10 }}
          variants={faqContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {FAQS.map((faq,i)=>(
            <motion.div key={i} variants={faqItem}>
              <Card
                style={{ overflow:"hidden", cursor:"pointer", transition:"box-shadow 0.2s", boxShadow: open===i ? `0 0 0 1.5px ${C.blue}, 0 2px 16px rgba(13,27,42,0.06)` : undefined }}
                onClick={()=>setOpen(open===i?null:i)}>
                <div style={{ padding:"18px 22px", display:"flex", justifyContent:"space-between", alignItems:"center", gap:16 }}>
                  <span style={{ color:C.text, fontWeight:600, fontSize:15, lineHeight:1.4 }}>{highlightCB(faq.q)}</span>
                  <span style={{ color:C.textSub, fontSize:18, flexShrink:0, transform:open===i?"rotate(45deg)":"none", transition:"transform 0.25s" }}>+</span>
                </div>
                <AnimatePresence>
                  {open===i && (
                    <motion.div
                      initial={{ height:0, opacity:0 }}
                      animate={{ height:"auto", opacity:1 }}
                      exit={{ height:0, opacity:0 }}
                      transition={{ duration:0.28, ease:"easeInOut" }}
                      style={{ overflow:"hidden" }}
                    >
                      <div style={{ padding:"0 22px 18px", color:C.textSub, fontSize:14, lineHeight:1.75, borderTop:`1px solid ${C.border}`, paddingTop:14 }}>
                        {highlightCB(faq.a)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ── FINAL CTA ───────────────────────────────────────────── */
function FinalCTA({ onCTA }) {
  return (
    <section style={{ background: C.dark, padding:"130px 5%", textAlign:"center", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:700, height:500, borderRadius:"50%", background:"radial-gradient(ellipse, rgba(255,159,28,0.09) 0%, transparent 70%)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:"10%", left:"5%", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle, rgba(123,97,255,0.08) 0%, transparent 70%)", pointerEvents:"none" }} />
      <motion.div
        style={{ maxWidth:620, margin:"0 auto", position:"relative" }}
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <SectionHeadline style={{ fontSize:"clamp(34px,5vw,60px)", fontWeight:900, color:"#fff", letterSpacing:"-2px", lineHeight:1.08, marginBottom:20 }}>
            Your financial future<br/>
            <OG>is still being written.</OG>
        </SectionHeadline>
        <motion.p variants={fadeUp} custom={0.1} style={{ color:"rgba(255,255,255,0.48)", fontSize:18, marginBottom:40, lineHeight:1.65 }}>
            Join Credit Bro and take the first step toward a stronger financial profile — backed by AI, built for real life.
        </motion.p>
        <motion.div variants={scaleIn} custom={0.2}>
          <CTAButton onClick={onCTA} style={{ padding:"18px 44px", fontSize:17 }}>
            Get Started Today →
          </CTAButton>
          <div style={{ color:"rgba(255,255,255,0.32)", fontSize:13, marginTop:18 }}>
            Starting at <span style={{ textDecoration:"line-through", opacity:0.65 }}>$69.99</span>{" "}
            <span style={{ color:"#fff", fontWeight:800 }}>$49.99/month</span> · Cancel anytime · A.I. Dispute Assistance Included Free
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ── FOOTER ──────────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{ background:C.dark, padding:"52px 5% 32px", borderTop:"1px solid rgba(255,255,255,0.07)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:48, marginBottom:44 }} className="cb-footer-grid">
          <div>
            <div style={{ marginBottom:14 }}>
              <img
                src="/assets/Final_1_Credit_Bro_Logo.png"
                alt="Credit Bro"
                style={{ height:52, width:"auto", objectFit:"contain" }}
              />
            </div>
            <p style={{ color:"rgba(255,255,255,0.35)", fontSize:13, lineHeight:1.7, maxWidth:260 }}>An AI-powered financial progression platform. Credit monitoring with AI dispute assistance and progression tools — built for modern consumers.</p>
            <div style={{ color:"rgba(255,255,255,0.2)", fontSize:12, marginTop:14 }}>A LumeCredit Financial, Inc. Product</div>
          </div>
          {[
            ["Product", ["Dashboard","AI Dispute","Monitoring","Credit Builder","Pricing"]],
            ["Company", ["About","Blog","Careers","Contact"]],
            ["Legal",   ["Privacy Policy","Terms of Service","AI Disclosure","Disclaimer"]],
          ].map(([heading,links])=>(
            <div key={heading}>
              <div style={{ color:"rgba(255,255,255,0.7)", fontWeight:700, fontSize:13, marginBottom:16 }}>{heading}</div>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {links.map(l=><a key={l} href="#" style={{ color:"rgba(255,255,255,0.35)", fontSize:13, textDecoration:"none" }}>{l}</a>)}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop:"1px solid rgba(255,255,255,0.07)", paddingTop:22, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
          <div style={{ color:"rgba(255,255,255,0.22)", fontSize:11 }}>© 2025 LumeCredit Financial, Inc. All rights reserved. Credit Bro is not a credit repair organization.</div>
          <div style={{ color:"rgba(255,255,255,0.22)", fontSize:11 }}>CreditBro.credit</div>
        </div>
      </div>
    </footer>
  );
}

/* ── QUOTE CAROUSEL DATA ─────────────────────────────────── */
const QUOTES = [
  { text: "Why did my credit score go down?",                    name: "Marcus T.",    initials: "MT" },
  { text: "I just can't get approved for my new home.",          name: "Sofia Ramirez", initials: "SR" },
  { text: "Where did all these negative accounts come from?",    name: "James K.",     initials: "JK" },
  { text: "I can't get rid of this interest piling up on my card!", name: "Linh Nguyen", initials: "LN" },
  { text: "Why can't I get a credit limit increase?",            name: "Amanda B.",    initials: "AB" },
  { text: "It's been months and nothing is changing.",           name: "Derek W.",     initials: "DW" },
];
const QUOTES_EXTENDED = [...QUOTES, ...QUOTES, ...QUOTES]; // 18 cards for seamless infinite loop

/* ── QUOTE CARD ──────────────────────────────────────────── */
function QuoteCard({ quote, width }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      style={{
        flex: "0 0 auto",
        width,
        background: "#FFFFFF",
        borderRadius: 20,
        padding: "28px 24px 24px",
        boxShadow: "0 2px 20px rgba(13,27,42,0.07), 0 1px 0 rgba(255,255,255,0.9) inset",
        border: `1px solid ${C.border}`,
        userSelect: "none",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Large decorative quote mark */}
      <div style={{
        fontSize: 72,
        lineHeight: 0.72,
        marginBottom: 18,
        background: C.orangeG,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        fontFamily: "Georgia, 'Times New Roman', serif",
        fontWeight: 700,
      }}>"</div>

      {/* Quote text */}
      <p style={{
        color: C.text,
        fontSize: "clamp(14px, 1.3vw, 16px)",
        fontWeight: 500,
        lineHeight: 1.65,
        marginBottom: 22,
        fontStyle: "italic",
        flexGrow: 1,
      }}>{quote.text}</p>

      {/* Name + avatar */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: "50%",
          background: C.orangeG,
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          <span style={{ color: "#fff", fontSize: 10, fontWeight: 900, letterSpacing: "0.04em" }}>{quote.initials}</span>
        </div>
        <span style={{
          fontSize: 13, fontWeight: 700,
          background: C.orangeG,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>— {quote.name}</span>
      </div>
    </motion.div>
  );
}

/* ── PAIN POINT / QUOTE CAROUSEL SECTION ─────────────────── */
function PainPointSection({ onCTA }) {
  const containerRef = useRef(null);
  const [cardW, setCardW]     = useState(0);
  const [dotIdx, setDotIdx]   = useState(0);
  const [paused, setPaused]   = useState(false);
  const posRef   = useRef(6);   // index into QUOTES_EXTENDED; 6 = QUOTES[0]
  const stepRef  = useRef(0);   // px per card step (cardW + gap)
  const xVal     = useMotionValue(0);
  const GAP      = 24;

  // Measure container on mount and resize
  useEffect(() => {
    const measure = () => {
      if (!containerRef.current) return;
      const w  = containerRef.current.offsetWidth;
      const cw = (w - GAP * 2) / 3;
      setCardW(cw);
      stepRef.current = cw + GAP;
      xVal.set(-(posRef.current * (cw + GAP)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [xVal]);

  // Advance one card (awaitable, safe to call from interval)
  const advanceRef = useRef(null);
  advanceRef.current = async () => {
    const s = stepRef.current;
    if (s === 0) return;
    const next = posRef.current + 1;
    posRef.current = next;
    setDotIdx((next - 6) % 6);

    await fmAnimate(xVal, -(next * s), { duration: 0.65, ease: [0.22, 1, 0.36, 1] });

    // After advancing past position 11, silently reset to 6 (same visual as 12)
    if (posRef.current >= 12) {
      posRef.current = 6;
      xVal.set(-(6 * s));
      setDotIdx(0);
    }
  };

  // Auto-scroll
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => advanceRef.current?.(), 3000);
    return () => clearInterval(id);
  }, [paused]);

  // Jump to specific dot/card
  const jumpTo = (i) => {
    const s = stepRef.current;
    const target = 6 + i;
    posRef.current = target;
    setDotIdx(i);
    fmAnimate(xVal, -(target * s), { duration: 0.6, ease: [0.22, 1, 0.36, 1] });
  };

  return (
    <section style={{
      background: C.bg,
      padding: "100px 5%",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${C.border} 50%, transparent)` }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <Fade><div style={{ color: C.orange, fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", marginBottom: 16 }}>
            REAL STORIES FROM REAL PEOPLE
          </div></Fade>
          <SectionHeadline style={{
            fontSize: "clamp(30px, 4vw, 52px)",
            fontWeight: 900,
            color: C.text,
            letterSpacing: "-1.5px",
            lineHeight: 1.12,
          }}>
            Millions struggle because of poor credit.<br />
            <OG>You don't have to.</OG>
          </SectionHeadline>
        </div>

        {/* Carousel container */}
        <div
          ref={containerRef}
          style={{ overflow: "hidden", position: "relative", marginBottom: 36, paddingBottom: 8 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Edge fade overlays for "enters" effect */}
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 8, width: 72, background: `linear-gradient(to right, ${C.bg}, transparent)`, zIndex: 2, pointerEvents: "none" }} />
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 8, width: 72, background: `linear-gradient(to left, ${C.bg}, transparent)`, zIndex: 2, pointerEvents: "none" }} />

          {cardW > 0 && (
            <motion.div style={{ display: "flex", gap: GAP, x: xVal, paddingTop: 4 }}>
              {QUOTES_EXTENDED.map((q, i) => (
                <QuoteCard key={i} quote={q} width={cardW} />
              ))}
            </motion.div>
          )}
        </div>

        {/* Navigation dots */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 52 }}>
          {QUOTES.map((_, i) => (
            <button
              key={i}
              onClick={() => jumpTo(i)}
              style={{
                width: i === dotIdx ? 22 : 6,
                height: 6,
                borderRadius: 99,
                background: i === dotIdx ? C.orange : "rgba(13,27,42,0.15)",
                border: "none",
                padding: 0,
                cursor: "pointer",
                transition: "all 0.35s ease",
              }}
            />
          ))}
        </div>

        {/* CTA */}
        <Fade>
          <div style={{ textAlign: "center" }}>
            <CTAButton onClick={onCTA} style={{ padding: "16px 44px", fontSize: 16 }}>
              Activate My Dashboard →
            </CTAButton>
            <div style={{ color: C.textSub, fontSize: 13, marginTop: 16 }}>
              No hard pull · Cancel anytime · AI Dispute Assistance Included
            </div>
          </div>
        </Fade>

      </div>
    </section>
  );
}

/* ── BENTO FEATURE SECTION ───────────────────────────────── */
function ScoreGauge({ value = 718, max = 850, min = 300, color = C.orange }) {
  const pct = (value - min) / (max - min);
  const angle = -140 + pct * 280;
  const r = 54, cx = 70, cy = 70;
  const toRad = d => (d * Math.PI) / 180;
  const arcPath = (startDeg, endDeg) => {
    const s = toRad(startDeg - 90), e = toRad(endDeg - 90);
    const x1 = cx + r * Math.cos(s), y1 = cy + r * Math.sin(s);
    const x2 = cx + r * Math.cos(e), y2 = cy + r * Math.sin(e);
    return `M ${x1} ${y1} A ${r} ${r} 0 ${endDeg - startDeg > 180 ? 1 : 0} 1 ${x2} ${y2}`;
  };
  return (
    <svg width="140" height="90" viewBox="0 0 140 90" style={{ overflow:"visible" }}>
      <path d={arcPath(-140, 140)} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" strokeLinecap="round" />
      <motion.path
        d={arcPath(-140, -140 + pct * 280)}
        fill="none" stroke={color} strokeWidth="10" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
      />
      <text x={cx} y={cy + 6} textAnchor="middle" fill="#fff" fontSize="18" fontWeight="900" fontFamily="Sora,sans-serif">{value}</text>
      <text x={cx} y={cy + 22} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="Sora,sans-serif">SCORE</text>
      {/* Needle */}
      <motion.line
        x1={cx} y1={cy}
        x2={cx + (r - 12) * Math.cos(toRad(angle - 90))}
        y2={cy + (r - 12) * Math.sin(toRad(angle - 90))}
        stroke={color} strokeWidth="2.5" strokeLinecap="round"
        initial={{ rotate: -140, originX: `${cx}px`, originY: `${cy}px` }}
        whileInView={{ rotate: angle }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
      />
      <circle cx={cx} cy={cy} r="4" fill={color} />
    </svg>
  );
}

function BentoSection() {
  const BUREAU_SCORES = [
    { name:"Equifax",   short:"EQ", score:718, color:C.orange  },
    { name:"TransUnion",short:"TU", score:724, color:C.blue    },
    { name:"Experian",  short:"EX", score:711, color:C.purple  },
  ];

  const ATTACK_ITEMS = [
    { bureau:"Experian",    label:"Experian Attack 1",    color:C.purple, icon:"⚡" },
    { bureau:"TransUnion",  label:"TransUnion Attack 1",  color:C.blue,   icon:"🎯" },
    { bureau:"AI Generate", label:"Generate Attack with AI", color:C.orange, icon:"✦", cta:true },
  ];

  return (
    <section style={{ background:C.bg2, padding:"100px 5%", position:"relative" }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:1, background:`linear-gradient(90deg,transparent,${C.border} 50%,transparent)` }} />
      <div style={{ maxWidth:1200, margin:"0 auto" }}>

        <div style={{ textAlign:"center", marginBottom:56 }}>
          <Fade><div style={{ color:C.orange, fontSize:11, fontWeight:700, letterSpacing:"0.16em", marginBottom:12 }}>EVERYTHING IN ONE PLACE</div></Fade>
          <SectionHeadline style={{ fontSize:"clamp(28px,4vw,46px)", fontWeight:900, color:C.text, letterSpacing:"-1.5px", lineHeight:1.1 }}>
            Built for the way <OG>real progress</OG> happens
          </SectionHeadline>
        </div>

        {/* ROW 1 */}
        <motion.div
          style={{ display:"grid", gridTemplateColumns:"3fr 2fr", gap:20, marginBottom:20 }}
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once:true, margin:"-100px" }}
        >
          {/* Big dark card — dashboard mockup */}
          <motion.div variants={staggerItem}>
            <DarkCard style={{ background:`linear-gradient(135deg, #0D1B2A 0%, #111E3C 100%)`, padding:"40px 40px 0", overflow:"hidden", minHeight:320, position:"relative" }}>
              <div style={{ marginBottom:28 }}>
                <div style={{ color:C.orange, fontSize:11, fontWeight:700, letterSpacing:"0.14em", marginBottom:10 }}>YOUR COMMAND CENTER</div>
                <h3 style={{ fontSize:"clamp(20px,2.2vw,28px)", fontWeight:800, color:"#fff", letterSpacing:"-0.8px", lineHeight:1.25, maxWidth:360 }}>
                  AI that helps you take control of your financial future
                </h3>
              </div>
              {/* Mini dashboard mockup */}
              <div style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"14px 14px 0 0", padding:"18px 20px", marginTop:4 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                  <div>
                    <div style={{ color:"rgba(255,255,255,0.3)", fontSize:9, letterSpacing:"0.1em", marginBottom:4 }}>FINANCIAL PROGRESS SCORE™</div>
                    <div style={{ color:"#fff", fontSize:28, fontWeight:900, letterSpacing:"-1.5px" }}>718 <span style={{ color:"#22C55E", fontSize:12 }}>+38 pts</span></div>
                  </div>
                  <div style={{ display:"flex", gap:8 }}>
                    {BUREAU_SCORES.map(b => (
                      <div key={b.short} style={{ background:"rgba(255,255,255,0.06)", borderRadius:8, padding:"6px 10px", textAlign:"center" }}>
                        <div style={{ color:b.color, fontWeight:800, fontSize:13 }}>{b.score}</div>
                        <div style={{ color:"rgba(255,255,255,0.25)", fontSize:8, marginTop:2 }}>{b.short}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ height:4, background:"rgba(255,255,255,0.07)", borderRadius:99, overflow:"hidden" }}>
                  <motion.div
                    style={{ height:"100%", background:C.orangeG, borderRadius:99 }}
                    initial={{ width:0 }} whileInView={{ width:"72%" }} viewport={{ once:true }}
                    transition={{ duration:1.2, ease:"easeOut", delay:0.4 }}
                  />
                </div>
                <div style={{ display:"flex", gap:8, marginTop:12 }}>
                  {["Review Ready","Score Alert","Insight"].map((tag,i) => (
                    <div key={tag} style={{ background:`rgba(${i===0?"255,159,28":i===1?"58,174,216":"123,97,255"},0.12)`, border:`1px solid rgba(${i===0?"255,159,28":i===1?"58,174,216":"123,97,255"},0.2)`, borderRadius:6, padding:"3px 9px", color:i===0?C.orange:i===1?C.blue:C.purple, fontSize:10, fontWeight:700 }}>{tag}</div>
                  ))}
                </div>
              </div>
            </DarkCard>
          </motion.div>

          {/* Score gauge card */}
          <motion.div variants={staggerItem}>
            <DarkCard style={{ background:`linear-gradient(135deg, #111E3C 0%, #0D1B2A 100%)`, padding:"36px 30px", minHeight:320, display:"flex", flexDirection:"column", justifyContent:"space-between" }}>
              <div>
                <div style={{ color:C.blue, fontSize:11, fontWeight:700, letterSpacing:"0.14em", marginBottom:10 }}>3-BUREAU BREAKDOWN</div>
                <h3 style={{ fontSize:20, fontWeight:800, color:"#fff", letterSpacing:"-0.5px", lineHeight:1.3, marginBottom:24 }}>
                  All three bureaus,<br/>one clear picture
                </h3>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                {BUREAU_SCORES.map((b, i) => (
                  <div key={b.short} style={{ display:"flex", alignItems:"center", gap:14 }}>
                    <div style={{ width:34, height:34, borderRadius:8, background:`rgba(${i===0?"255,159,28":i===1?"58,174,216":"123,97,255"},0.15)`, border:`1px solid rgba(${i===0?"255,159,28":i===1?"58,174,216":"123,97,255"},0.25)`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <span style={{ color:b.color, fontSize:10, fontWeight:800 }}>{b.short}</span>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                        <span style={{ color:"rgba(255,255,255,0.55)", fontSize:11 }}>{b.name}</span>
                        <span style={{ color:"#fff", fontWeight:800, fontSize:13 }}>{b.score}</span>
                      </div>
                      <div style={{ height:4, background:"rgba(255,255,255,0.07)", borderRadius:99, overflow:"hidden" }}>
                        <motion.div
                          style={{ height:"100%", background:b.color, borderRadius:99 }}
                          initial={{ width:0 }}
                          whileInView={{ width:`${((b.score - 300) / 550) * 100}%` }}
                          viewport={{ once:true }}
                          transition={{ duration:1.0, ease:"easeOut", delay: 0.3 + i * 0.15 }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </DarkCard>
          </motion.div>
        </motion.div>

        {/* ROW 2 */}
        <motion.div
          style={{ display:"grid", gridTemplateColumns:"2fr 3fr", gap:20 }}
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once:true, margin:"-100px" }}
        >
          {/* Dispute engine card */}
          <motion.div variants={staggerItem}>
            <DarkCard style={{ background:`linear-gradient(135deg, #0D1B2A 0%, #141F38 100%)`, padding:"34px 30px", minHeight:280 }}>
              <div style={{ color:C.orange, fontSize:11, fontWeight:700, letterSpacing:"0.14em", marginBottom:10 }}>DISPUTE ENGINE</div>
              <h3 style={{ fontSize:18, fontWeight:800, color:"#fff", letterSpacing:"-0.4px", lineHeight:1.3, marginBottom:22 }}>AI-Powered Attack Queue</h3>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {ATTACK_ITEMS.map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    style={{
                      display:"flex", alignItems:"center", gap:12,
                      background: item.cta ? `rgba(255,159,28,0.10)` : "rgba(255,255,255,0.04)",
                      border: item.cta ? `1px solid rgba(255,159,28,0.25)` : "1px solid rgba(255,255,255,0.07)",
                      borderRadius:10, padding:"11px 14px", cursor:"pointer",
                    }}
                  >
                    <div style={{ width:30, height:30, borderRadius:8, background:`rgba(${item.color===C.orange?"255,159,28":item.color===C.blue?"58,174,216":"123,97,255"},0.15)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, flexShrink:0 }}>{item.icon}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ color: item.cta ? C.orange : "rgba(255,255,255,0.80)", fontSize:13, fontWeight:item.cta?700:500 }}>{item.label}</div>
                      <div style={{ color:"rgba(255,255,255,0.25)", fontSize:10, marginTop:2 }}>{item.bureau}</div>
                    </div>
                    <span style={{ color:"rgba(255,255,255,0.2)", fontSize:14 }}>›</span>
                  </motion.div>
                ))}
              </div>
            </DarkCard>
          </motion.div>

          {/* Wide headline card */}
          <motion.div variants={staggerItem}>
            <Card style={{ padding:"40px 44px", minHeight:280, display:"flex", flexDirection:"column", justifyContent:"center", position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:-40, right:-40, width:220, height:220, borderRadius:"50%", background:"radial-gradient(circle, rgba(255,159,28,0.07) 0%, transparent 70%)", pointerEvents:"none" }} />
              <div style={{ color:C.orange, fontSize:11, fontWeight:700, letterSpacing:"0.14em", marginBottom:14 }}>ZERO MANUAL WORK</div>
              <h3 style={{ fontSize:"clamp(22px,2.4vw,34px)", fontWeight:900, color:C.text, letterSpacing:"-1px", lineHeight:1.2, marginBottom:18, maxWidth:460 }}>
                AI Disputing Engine that<br/><OG>does the hard work for you</OG>
              </h3>
              <p style={{ color:C.textSub, fontSize:15, lineHeight:1.72, maxWidth:420, marginBottom:28 }}>
                Our engine scans all three bureaus, identifies disputable items, and generates attorney-grade challenge language — ready to send in minutes, not months.
              </p>
              <div style={{ display:"flex", gap:18, flexWrap:"wrap" }}>
                {["Inaccurate Items","Outdated Accounts","Unverifiable Data","Mixed Files"].map(tag => (
                  <div key={tag} style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <span style={{ color:C.orange, fontSize:12 }}>✓</span>
                    <span style={{ color:C.textSub, fontSize:13, fontWeight:500 }}>{tag}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

/* ── ROOT ────────────────────────────────────────────────── */
export default function CreditBroHomepage() {
  const [showModal, setShowModal] = useState(false);
  const open = () => setShowModal(true);

  return (
    <div style={{ background:C.bg, minHeight:"100vh", fontFamily:"'Sora','DM Sans',system-ui,sans-serif", color:C.text, overflowX:"hidden" }}>
      <style>{`
        ${FONTS}
        *{box-sizing:border-box;margin:0;padding:0;}
        @keyframes cb-pulse{0%,100%{opacity:1}50%{opacity:0.35}}
        @keyframes cb-sparkle-twinkle{
          0%  {transform:scale(0.3) rotate(0deg);   opacity:0.1;}
          25% {transform:scale(1.4) rotate(45deg);  opacity:1.0;}
          50% {transform:scale(0.7) rotate(90deg);  opacity:0.4;}
          75% {transform:scale(1.2) rotate(135deg); opacity:0.9;}
          100%{transform:scale(0.3) rotate(180deg); opacity:0.1;}
        }
        @keyframes cb-sparkle-pulse{
          0%,100%{box-shadow:0 0 4px 1px rgba(255,210,80,0.4);}
          50%{box-shadow:0 0 14px 4px rgba(255,210,80,0.95);}
        }
        .cb-sparkle::before,.cb-sparkle::after{content:"";position:absolute;inset:0;margin:auto;background:linear-gradient(135deg,#FFD84D,#FF8A00);border-radius:999px;}
        .cb-sparkle::before{width:100%;height:2.5px;top:calc(50% - 1.25px);box-shadow:0 0 8px 3px rgba(255,200,60,0.85);}
        .cb-sparkle::after{height:100%;width:2.5px;left:calc(50% - 1.25px);box-shadow:0 0 8px 3px rgba(255,200,60,0.85);}
        .cb-sparkle{animation:cb-sparkle-twinkle 2.2s ease-in-out infinite;filter:drop-shadow(0 0 6px rgba(255,200,60,0.7));}
        .cb-shimmer-ribbon{position:absolute;left:10%;right:10%;top:46%;height:118px;background:linear-gradient(90deg,transparent,rgba(255,159,28,.13),rgba(58,174,216,.08),transparent);filter:blur(18px);border-radius:999px;animation:cb-ribbon-drift 8s ease-in-out infinite;pointer-events:none}
        .cb-card-hover:hover,.cb-card-lift:hover{transform:translateY(-4px);box-shadow:0 8px 32px rgba(13,27,42,0.10),0 1px 0 rgba(255,255,255,0.9) inset!important;}
        .cb-card-hover,.cb-card-lift{transition:transform 0.28s ease,box-shadow 0.28s ease;}
        .cb-navlinks{display:flex;}
        @media(max-width:960px){.cb-navlinks{display:none;}}
        @media(max-width:760px){
          .cb-hero-grid,.cb-two-col{grid-template-columns:1fr!important;}
          .cb-footer-grid{grid-template-columns:1fr 1fr!important;}
        }
      `}</style>

      <Navbar onCTA={open} />
      <ManifestoSection />
      <HeroSection onCTA={open} />
      <PainPointSection onCTA={open} />
      <VideoSection />
      <FixBuildBankSection />
      <BentoSection />
      <HowItWorksSection />
      <AISection />
      <PricingSection onCTA={open} />
      <FAQSection />
      <FinalCTA onCTA={open} />
      <Footer />

      {showModal && (
        <div style={{ position:"fixed", inset:0, zIndex:200, background:"rgba(13,27,42,0.55)", backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)", display:"flex", alignItems:"center", justifyContent:"center", padding:20 }} onClick={()=>setShowModal(false)}>
          <Card style={{ padding:44, maxWidth:420, width:"100%", textAlign:"center", boxShadow:"0 24px 80px rgba(13,27,42,0.18)" }} onClick={e=>e.stopPropagation()}>
            <div style={{ marginBottom:16 }}>
              <img
                src="/assets/Final_1_Credit_Bro_Logo.png"
                alt="Credit Bro"
                style={{ height:72, width:"auto", objectFit:"contain" }}
              />
            </div>
            <h3 style={{ color:C.text, fontSize:24, fontWeight:800, marginBottom:10, letterSpacing:"-0.5px" }}>Your journey begins.</h3>
            <p style={{ color:C.textSub, fontSize:15, lineHeight:1.7, marginBottom:28 }}>Credit Bro is designed to help guide your financial progression with AI-powered insights, monitoring, and smarter tools built for real life.</p>
            <CTAButton style={{ width:"100%", justifyContent:"center", padding:"16px 28px" }}>Continue →</CTAButton>
            <div style={{ color:C.textSub, fontSize:12, marginTop:16, cursor:"pointer" }} onClick={()=>setShowModal(false)}>Maybe later</div>
          </Card>
        </div>
      )}
    </div>
  );
}
