"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

export default function ContactSection() {
  return (
  <section id="contact" className="mx-auto w-full max-w-5xl px-6 text-center lg:px-0">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel relative overflow-hidden px-10 py-12"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-transparent to-sky-500/10" />
        <div className="relative z-10 flex flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-300">Get Started</p>
          <h3 className="font-display text-4xl text-white">Start managing your inventory today</h3>
          <p className="mx-auto max-w-2xl text-base text-slate-300">
            Connect to your backend API and start tracking your kitchen raw materials. Add items, update quantities, and never run out of stock again.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://github.com/freshpex/minifastapicrudapp"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white"
            >
              <Github className="h-4 w-4" /> Backend Setup Guide
            </a>
            <a
              href="#inventory"
              className="inline-flex items-center gap-2 rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-slate-900"
            >
              View Your Inventory
            </a>
          </div>
          <div className="mx-auto flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
            <span>Works on all devices</span>
            <span>Install as an app</span>
            <span>Real-time updates</span>
            <span>Easy to use</span>
          </div>
        </div>
        <motion.a
          href="#inventory"
          whileHover={{ y: -4 }}
          className="absolute -right-6 bottom-6 flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/60 px-4 py-2 text-xs uppercase tracking-[0.3em]"
        >
          View Inventory
          <ArrowUpRight className="h-4 w-4" />
        </motion.a>
      </motion.div>
    </section>
  );
}
