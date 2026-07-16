"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { formatTimecode } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink-950 pb-10 pt-40 text-white noise-overlay">
      {/* Background video placeholder */}
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover opacity-45"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1920"
        >
          <source src="/videos/hero-placeholder.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/20" />
        <div className="absolute inset-0 bg-brand-gradient-radial opacity-[0.12]" />
      </div>

      {/* Floating gradient orbs */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[8%] top-[22%] h-40 w-40 rounded-full bg-cool-gradient opacity-30 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 24, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[6%] top-[38%] h-56 w-56 rounded-full bg-warm-gradient opacity-25 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex items-center gap-3"
        >
          <Image src="/logo.png" alt="Youthin Production" width={44} height={44} className="h-10 w-10" />
          <span className="font-mono text-xs uppercase tracking-widest2 text-white/60">
            Photography &amp; Videography Agency
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.65, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl font-display text-[13vw] font-semibold leading-[0.92] tracking-tightest sm:text-7xl lg:text-8xl"
        >
          We shoot stories,
          <br />
          not just <span className="text-gradient">frames.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.85, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-lg text-lg leading-relaxed text-white/70"
        >
          Youthin Production is a cinematic photo &amp; video studio for brands, couples
          and stages who want to be remembered in motion.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-mono text-xs uppercase tracking-widest2 text-ink-950 transition-transform hover:scale-105"
          >
            View Portfolio
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-mono text-xs uppercase tracking-widest2 text-white transition-colors hover:border-coral hover:text-coral"
          >
            <Play size={14} />
            Book a Session
          </Link>
        </motion.div>

        {/* Signature: video scrubber timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3, duration: 1 }}
          className="mt-16 flex items-center gap-4 border-t border-white/15 pt-5"
        >
          <span className="font-mono text-[11px] text-white/50">{formatTimecode(0)}</span>
          <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/15">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "38%" }}
              transition={{ delay: 2.6, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-brand-gradient"
            />
            <motion.span
              initial={{ left: "0%" }}
              animate={{ left: "38%" }}
              transition={{ delay: 2.6, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-1/2 h-3 w-3 -translate-y-1/2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.15)]"
            />
          </div>
          <span className="font-mono text-[11px] text-white/50">{formatTimecode(163)}</span>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6 }}
        className="absolute bottom-8 right-6 hidden flex-col items-center gap-2 lg:flex lg:right-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="h-9 w-5 rounded-full border border-white/30 p-1"
        >
          <div className="h-1.5 w-1.5 rounded-full bg-white" />
        </motion.div>
        <span className="font-mono text-[10px] uppercase tracking-widest2 text-white/40">Scroll</span>
      </motion.div>
    </section>
  );
}
