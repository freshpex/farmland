"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

const navLinks = [
  { label: "Inventory", href: "#inventory" },
  { label: "Insights", href: "#insights" },
  { label: "Showcase", href: "#showcase" },
  { label: "Contact", href: "#contact" },
];

export default function TopNav() {
  const gradientId = useMemo(() => Math.random().toString(36).slice(2, 8), []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="sticky top-4 z-50 mx-auto flex w-full max-w-5xl items-center justify-between rounded-full border border-white/10 bg-slate-950/60 px-5 py-3 text-sm shadow-lg backdrop-blur"
    >
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-emerald-200">
        <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse" />
        Farmland Studio
      </div>
      <div className="hidden items-center gap-1 md:flex">
        {navLinks.map((link) => (
          <motion.a
            key={link.href}
            href={link.href}
            whileHover={{ y: -2 }}
            className="rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-200/80 transition hover:bg-white/10 hover:text-white"
          >
            {link.label}
          </motion.a>
        ))}
      </div>
      <motion.a
        href="https://minifastapicrudapp.vercel.app/docs"
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.02 }}
        className="hidden items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-slate-900 md:inline-flex"
      >
        API Docs
      </motion.a>
      <svg className="absolute inset-0 -z-10 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={`nav-${gradientId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(16,185,129,.2)" />
            <stop offset="60%" stopColor="rgba(14,165,233,.15)" />
            <stop offset="100%" stopColor="rgba(236,72,153,.15)" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="100%" height="100%" rx="999" stroke={`url(#nav-${gradientId})`} strokeWidth="2" fill="none" />
      </svg>
    </motion.nav>
  );
}
