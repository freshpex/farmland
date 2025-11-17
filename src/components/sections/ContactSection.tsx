"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";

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
          <p className="text-xs uppercase tracking-[0.35em] text-slate-300">Portfolio CTA</p>
          <h3 className="font-display text-4xl text-white">Ready to ship beautiful operator experiences.</h3>
          <p className="mx-auto max-w-2xl text-base text-slate-300">
            This frontend pairs with the FastAPI backend instantly. Deploy it to Vercel, wire your environment variables, and showcase a full-stack story that feels premium.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://github.com/freshpex/minifastapicrudapp"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white"
            >
              <Github className="h-4 w-4" /> View backend repo
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-slate-900"
            >
              <Linkedin className="h-4 w-4" /> Connect
            </a>
          </div>
          <div className="mx-auto flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
            <span>FastAPI + PostgreSQL + SQLAlchemy</span>
            <span>Next.js 14 App Router</span>
            <span>Redux Toolkit + RTK thunks</span>
            <span>Framer Motion</span>
          </div>
        </div>
        <motion.a
          href="#inventory"
          whileHover={{ y: -4 }}
          className="absolute -right-6 bottom-6 flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/60 px-4 py-2 text-xs uppercase tracking-[0.3em]"
        >
          Explore console
          <ArrowUpRight className="h-4 w-4" />
        </motion.a>
      </motion.div>
    </section>
  );
}
