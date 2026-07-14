"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SuccessCard from "./SuccessCard";
import { submitLead, EMAIL_RE, INPUT_CLASS } from "./leads";

function FieldError({ msg }) {
  if (!msg) return null;
  return <p className="mt-1.5 pl-1 text-xs font-medium text-red-400">{msg}</p>;
}

export default function HeroSignupForm() {
  const [values, setValues] = useState({ firstName: "", email: "", phone: "" });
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
    if (!values.email.trim()) next.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(values.email.trim()))
      next.email = "That email doesn't look right — double-check it.";
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }

    setSubmitting(true);
    setApiError(false);
    try {
      await submitLead({
        subject: "New Credit Bro Early Access Signup",
        first_name: values.firstName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        lead_source: "hero_form",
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
      <div id="hero-signup" className="mt-9 max-w-xl">
        <SuccessCard email={values.email.trim()} />
      </div>
    );
  }

  return (
    <motion.form
      id="hero-signup"
      noValidate
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 1.45 }}
      className="mt-9 max-w-xl scroll-mt-28"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <input
            id="hero-first-name"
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
        className="btn-shimmer mt-4 w-full rounded-xl bg-gradient-to-r from-ember-400 via-ember-500 to-ember-600 py-4 font-display text-base font-extrabold text-white shadow-[0_12px_44px_rgba(255,122,31,0.45)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? "Locking in your spot…" : "Get Early Access — First Month $1 →"}
      </motion.button>

      {apiError && (
        <p className="mt-3 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          Hmm, something went wrong on our end. Please try again in a moment.
        </p>
      )}
    </motion.form>
  );
}
