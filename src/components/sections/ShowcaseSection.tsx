"use client";

import { motion } from "framer-motion";
import { Code, Palette, ShieldCheck, Workflow } from "lucide-react";

const features = [
  {
    icon: Workflow,
    title: "Redux-powered workflows",
    description: "Typed slices, optimistic updates, and server synchronization built on Redux Toolkit.",
  },
  {
    icon: Palette,
    title: "Cinematic UI",
    description: "Framer Motion orchestrates micro-interactions, parallax beams, and immersive gradients.",
  },
  {
    icon: Code,
    title: "API-first architecture",
    description: "Decoupled FastAPI backend with typed clients, reusable hooks, and env-configured endpoints.",
  },
  {
    icon: ShieldCheck,
    title: "Production readiness",
    description: "Loading states, error surfaces, and accessibility-friendly components for portfolio demos.",
  },
];

export default function ShowcaseSection() {
  return (
  <section id="showcase" className="mx-auto w-full max-w-6xl px-6 lg:px-0">
  <div className="rounded-[32px] border border-white/5 bg-white/10 p-8">
        <div className="flex flex-col gap-4 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Narrative layer</p>
          <h3 className="font-display text-3xl text-white">Why teams love Farmland</h3>
          <p className="text-slate-400">
            Every detail is designed to be portfolio-ready — from motion choreography to clean state management.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-[28px] border border-white/5 bg-gradient-to-br from-white/4 to-transparent p-6 text-left"
            >
              <feature.icon className="mb-3 h-8 w-8 text-emerald-300" />
              <h4 className="text-xl font-semibold text-white">{feature.title}</h4>
              <p className="mt-2 text-sm text-slate-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
