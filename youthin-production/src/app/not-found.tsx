import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center bg-ink-950 px-6 text-center text-white noise-overlay">
      <span className="font-mono text-xs uppercase tracking-widest2 text-coral">Error 404</span>
      <h1 className="mt-6 font-display text-7xl font-semibold tracking-tightest sm:text-9xl">
        <span className="text-gradient">Cut.</span>
      </h1>
      <p className="mt-6 max-w-md text-white/60">
        This frame didn't make the final edit. The page you're looking for doesn't exist or has moved.
      </p>
      <Link
        href="/"
        className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-mono text-xs uppercase tracking-widest2 text-ink-950 transition-transform hover:scale-105"
      >
        <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
        Back to Home
      </Link>
    </section>
  );
}
