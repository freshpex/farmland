"use client";

import { motion } from "framer-motion";
import { Code, Palette, ShieldCheck, Workflow } from "lucide-react";

const features = [
  {
    icon: Workflow,
    title: "Smart organization",
    description: "Filter by status or supplier, search by name, and get real-time updates on your inventory.",
  },
  {
    icon: Palette,
    title: "Beautiful interface",
    description: "Easy-to-use design with smooth animations and clear visual indicators for stock levels.",
  },
  {
    icon: Code,
    title: "Works everywhere",
    description: "Use on your phone, tablet, or computer. Install as an app for offline access.",
  },
  {
    icon: ShieldCheck,
    title: "Always reliable",
    description: "Your data is safe with automatic syncing and clear feedback on all actions.",
  },
];

export default function ShowcaseSection() {
  return (
  <section id="showcase" className="mx-auto w-full max-w-6xl px-6 lg:px-0">
  <div className="rounded-[32px] border border-white/5 bg-white/10 p-8">
        <div className="flex flex-col gap-4 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Key Features</p>
          <h3 className="font-display text-3xl text-white">Everything You Need</h3>
          <p className="text-slate-400">
            Simple, powerful tools to manage your kitchen inventory efficiently.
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
