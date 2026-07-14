"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SuccessCard from "../components/SuccessCard";
import { submitLead, EMAIL_RE, INPUT_CLASS } from "../components/leads";

const GOALS = [
  "Fix my credit",
  "Build my credit",
  "Buy a home",
  "Get approved for a car",
  "All of the above",
];

function FieldError({ msg }) {
  if (!msg) return null;
  return <p className="mt-1.5 pl-1 text-xs font-medium text-red-400">{msg}</p>;
}

export default function WaitlistForm() {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    goal: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState(false);

  const set = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!values.firstName.trim()) next.firstName = "Please enter your first name.";
    if (!values.lastName.trim()) next.lastName = "Please enter your last name.";
    if (!values.email.trim()) next.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(values.email.trim()))
      next.email = "That email doesn't look right — double-check it.";
    if (!values.goal) next.goal = "Pick the goal that fits you best.";
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }

    setSubmitting(true);
    setApiError(false);
    try {
      await submitLead({
        subject: "New Credit Bro Waitlist Signup — /waitlist page",
        first_name: values.firstName.trim(),
        last_name: values.lastName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        biggest_goal: values.goal,
        lead_source: "waitlist_page",
      });
      setSubmitted(true);
    } catch {
      setApiError(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="mt-10">
        <SuccessCard email={values.email.trim()} large />
      </div>
    );
  }

  return (
    <motion.form
      noValidate
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
      className="mt-10"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <input
            type="text"
            autoComplete="given-name"
            placeholder="First name"
            value={values.firstName}
            onChange={set("firstName")}
            aria-invalid={!!errors.firstName}
            className={INPUT_CLASS}
          />
          <FieldError msg={errors.firstName} />
        </div>
        <div>
          <input
            type="text"
            autoComplete="family-name"
            placeholder="Last name"
            value={values.lastName}
            onChange={set("lastName")}
            aria-invalid={!!errors.lastName}
            className={INPUT_CLASS}
          />
          <FieldError msg={errors.lastName} />
        </div>
      </div>

      <div className="mt-3">
        <input
          type="email"
          autoComplete="email"
          placeholder="Email address"
          value={values.email}
          onChange={set("email")}
          aria-invalid={!!errors.email}
          className={INPUT_CLASS}
        />
        <FieldError msg={errors.email} />
      </div>

      <div className="mt-3">
        <input
          type="tel"
          autoComplete="tel"
          placeholder="Phone number (optional)"
          value={values.phone}
          onChange={set("phone")}
          className={INPUT_CLASS}
        />
      </div>

      <div className="mt-3">
        <div className="relative">
          <select
            value={values.goal}
            onChange={set("goal")}
            aria-invalid={!!errors.goal}
            className={`${INPUT_CLASS} appearance-none pr-10 ${values.goal ? "text-white" : "text-white/35"}`}
          >
            <option value="" disabled className="bg-space-950 text-white/50">
              What&rsquo;s your biggest goal?
            </option>
            {GOALS.map((g) => (
              <option key={g} value={g} className="bg-space-950 text-white">
                {g}
              </option>
            ))}
          </select>
          <svg
            aria-hidden
            viewBox="0 0 16 16"
            fill="none"
            className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-white/45"
          >
            <path
              d="M4 6l4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <FieldError msg={errors.goal} />
      </div>

      {/* Honeypot — hidden from humans, catches bots */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <motion.button
        type="submit"
        disabled={submitting}
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="glow-ring-ember btn-shimmer relative mt-5 w-full rounded-xl bg-gradient-to-r from-ember-400 via-ember-500 to-ember-600 py-4.5 font-display text-lg font-extrabold text-white shadow-[0_12px_44px_rgba(255,122,31,0.45)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? "Locking in your spot…" : "Claim My $1 First Month →"}
      </motion.button>

      {apiError && (
        <p className="mt-3 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          Hmm, something went wrong on our end. Please try again in a moment.
        </p>
      )}

      <p className="mt-4 text-center text-xs font-medium tracking-wide text-white/40">
        No hard pull · Cancel anytime · 110% money-back guarantee
      </p>
    </motion.form>
  );
}
