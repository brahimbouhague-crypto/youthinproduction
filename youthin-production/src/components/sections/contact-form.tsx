"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const serviceOptions = [
  "Photography",
  "Videography",
  "Drone Footage",
  "Wedding Coverage",
  "Events",
  "Commercial Content",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-start gap-4 rounded-3xl border border-coral/30 bg-coral/5 p-10"
      >
        <CheckCircle2 className="text-coral" size={32} />
        <h3 className="font-display text-2xl font-semibold">Message sent.</h3>
        <p className="text-ink-500 dark:text-ink-300">
          We reply to every inquiry within one business day. Talk soon.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-6"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" name="name" type="text" placeholder="Amel Haddad" required />
        <Field label="Email" name="email" type="email" placeholder="you@email.com" required />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Phone" name="phone" type="tel" placeholder="+212 663 139 254" />
        <div>
          <label className="font-mono text-[11px] uppercase tracking-widest2 text-ink-400">
            Service
          </label>
          <select
            name="service"
            required
            defaultValue=""
            className="mt-2 w-full border-b border-ink-300 bg-transparent py-3 text-sm outline-none focus:border-coral dark:border-white/20"
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="font-mono text-[11px] uppercase tracking-widest2 text-ink-400">
          Project details
        </label>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us about the date, location and vision..."
          className="mt-2 w-full resize-none border-b border-ink-300 bg-transparent py-3 text-sm outline-none placeholder:text-ink-400 focus:border-coral dark:border-white/20"
        />
      </div>
      <button
        type="submit"
        className="group inline-flex items-center gap-2 rounded-full bg-ink-950 px-7 py-4 font-mono text-xs uppercase tracking-widest2 text-white transition-transform hover:scale-105 dark:bg-white dark:text-ink-950"
      >
        Send Message
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="font-mono text-[11px] uppercase tracking-widest2 text-ink-400">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full border-b border-ink-300 bg-transparent py-3 text-sm outline-none placeholder:text-ink-400 focus:border-coral dark:border-white/20"
      />
    </div>
  );
}
