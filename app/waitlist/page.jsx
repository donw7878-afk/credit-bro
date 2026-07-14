import Link from "next/link";
import WaitlistForm from "./WaitlistForm";

export const metadata = {
  title: "Claim Your $1 First Month — Credit Bro",
  description:
    "Founding member pricing: get your first month of the complete Credit Bro ecosystem for $1 — a $68.99 savings. Limited spots available.",
};

const DAY_ONE = [
  "3-Bureau Credit Monitoring — 24/7 access",
  "Credit Bro Dispute Engine™ — FREE, attorney-grade AI",
  "Rent Reporting Tradeline — build credit immediately",
  "Financial Progress Dashboard™",
  "Cancel anytime",
];

export default function WaitlistPage() {
  return (
    <main className="metal-sheen grain relative min-h-screen overflow-hidden">
      {/* Static aurora wash */}
      <div
        aria-hidden
        className="absolute -top-1/4 left-1/2 h-[110vh] w-[120vw] -translate-x-1/2 opacity-60"
        style={{
          background:
            "radial-gradient(42% 38% at 35% 40%, rgba(14,165,233,0.18), transparent 70%), radial-gradient(36% 32% at 70% 30%, rgba(233,189,85,0.14), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-2xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20">
        {/* Wordmark — intentionally not a link; this page has one job */}
        <p className="text-center font-display text-xl font-extrabold tracking-tight">
          <span className="text-white">Credit</span>{" "}
          <span className="text-gold-gradient">Bro</span>
        </p>

        <h1 className="mt-10 text-center font-display text-5xl leading-[1.05] font-extrabold tracking-tight text-white sm:text-6xl">
          Your first month is <span className="text-gold-gradient">$1.</span>
        </h1>
        <p className="mt-4 text-center text-lg text-white/65">
          That&rsquo;s a <span className="font-bold text-white">$68.99 savings</span> just for
          getting in early.
        </p>

        {/* Offer reminder */}
        <div className="shimmer-host mt-10 rounded-3xl border border-gold-400/40 bg-gradient-to-b from-gold-400/12 to-gold-500/4 p-7 shadow-[inset_0_1px_0_rgba(249,231,184,0.2)] sm:p-8">
          <p className="font-display text-xs font-bold tracking-[0.25em] text-gold-300 uppercase">
            What you get on day one
          </p>
          <ul className="mt-4 space-y-3">
            {DAY_ONE.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/85 sm:text-base">
                <span aria-hidden>✅</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <WaitlistForm />

        {/* Urgency */}
        <div className="mt-12 text-center">
          <p className="soft-pulse font-display text-sm font-bold tracking-wide text-gold-300">
            ⚡ Founding Member Pricing — Limited Spots Available
          </p>
          <div className="mx-auto mt-4 h-3 max-w-md overflow-hidden rounded-full bg-white/8 shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)]">
            <div
              className="btn-shimmer h-full rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-ember-500"
              style={{ width: "67%" }}
            />
          </div>
          <p className="mt-2.5 text-xs font-medium tracking-wide text-white/50">
            Founding member spots: <span className="font-bold text-gold-300">67% claimed</span>
          </p>
        </div>
      </div>

      {/* Minimal footer */}
      <footer className="relative z-10 border-t border-white/8 py-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 px-5 text-center sm:px-8">
          <Link
            href="/"
            className="text-sm font-medium text-white/55 transition-colors hover:text-white"
          >
            ← Back to CreditBro.credit
          </Link>
          <p className="text-xs text-white/35">
            © {new Date().getFullYear()} Credit Bro · creditbro.credit · All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
