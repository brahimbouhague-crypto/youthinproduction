"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Instagram, Facebook, Music2, ArrowUpRight } from "lucide-react";

const quickLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/videos", label: "Videos" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [{ href: "/privacy-policy", label: "Privacy Policy" }];

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="relative overflow-hidden border-t border-ink-200/60 bg-paper dark:border-white/10 dark:bg-ink-950">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image src="/logo.png" alt="Youthin Production" width={40} height={40} className="h-9 w-9" />
              <span className="font-display text-lg font-semibold">Youthin Production</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm text-ink-500 dark:text-ink-300">
              A photography &amp; videography studio crafting cinematic stories for brands, couples and stages.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Instagram, Facebook, Music2].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-colors hover:border-coral hover:text-coral dark:border-white/15 dark:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-ink-400">Quick Links</p>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink-600 hover:text-coral dark:text-ink-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-ink-400">Studio</p>
            <ul className="mt-5 space-y-3 text-sm text-ink-600 dark:text-ink-200">
              <li>brahimbouhague@gmail.com</li>
              <li>+212 663 139 254</li>
              <li>Casablanca, Morocco</li>
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-coral">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-ink-400">Stay in the loop</p>
            <p className="mt-5 text-sm text-ink-600 dark:text-ink-200">
              Occasional notes on new work. No noise.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-4 flex items-center gap-2 border-b border-ink-300 pb-2 dark:border-white/20"
            >
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
              />
              <button type="submit" aria-label="Subscribe" className="text-coral">
                <ArrowUpRight size={18} />
              </button>
            </form>
            {submitted && (
              <p className="mt-2 font-mono text-[11px] text-coral">Subscribed — welcome in.</p>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ink-200/60 pt-8 text-xs text-ink-400 dark:border-white/10 sm:flex-row">
          <p>© {new Date().getFullYear()} Youthin Production. All rights reserved.</p>
          <p className="font-mono uppercase tracking-widest2">Shot. Cut. Delivered.</p>
        </div>
      </div>
    </footer>
  );
}
