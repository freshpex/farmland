"use client";

import { motion } from "framer-motion";
import { Activity, Database, Sparkles, Zap } from "lucide-react";
import { useMemo } from "react";
import { useAppSelector } from "@/store/hooks";
import { formatDate } from "@/lib/utils";

const floatingOrbs = new Array(4).fill(null).map((_, index) => ({
  id: index,
  delay: index * 0.6,
  size: 180 - index * 18,
}));

export default function HeroSection() {
  const { items, lastSynced, status } = useAppSelector((state) => state.rawMaterials);

  const metrics = useMemo(() => {
    const totalCost = items.reduce((acc, item) => acc + (item.cost ?? 0), 0);
    const lowStock = items.filter((item) => item.minStockLevel && item.quantity <= item.minStockLevel);
    const diversity = new Set(items.map((item) => item.supplier ?? "supplier"));

    return {
      totalItems: items.length,
      totalCost,
      lowStock: lowStock.length,
      suppliers: diversity.size,
    };
  }, [items]);

  return (
    <section className="relative mx-auto mt-16 flex w-full max-w-6xl flex-col gap-10 px-6 lg:px-0">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-panel relative overflow-hidden px-8 py-10"
      >
        <div className="absolute inset-0">
          <div className="orbital-field" />
          {floatingOrbs.map((orb) => (
            <motion.span
              key={orb.id}
              className="absolute left-1/2 top-1/3 aspect-square -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-400/20 via-cyan-400/10 to-transparent blur-3xl"
              style={{ width: orb.size }}
              animate={{ y: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 8 + orb.delay, delay: orb.delay, ease: "easeInOut" }}
            />
          ))}
        </div>
        <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1 text-xs uppercase tracking-[0.2em] text-emerald-200/90">
              <Sparkles className="h-4 w-4 text-emerald-200" />
              Farmland Control Studio
            </div>
            <h1 className="font-display text-4xl leading-tight tracking-tight text-white sm:text-5xl lg:text-[58px]">
              Portfolio-grade dashboard for the Kitchen Raw Materials API.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-300">
              Built with Next.js 14, Redux Toolkit, and FastAPI — this experience turns CRUD into theatre with
              cinematic gradients, living data, and delightful micro-interactions.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-500 px-8 py-3 text-base font-semibold text-slate-950"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Launch Inventory Console
                  <Zap className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-20" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-2xl border border-white/15 px-8 py-3 text-base font-semibold text-white/80 backdrop-blur-xl"
              >
                Browse Experience Map
              </motion.button>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid min-w-[280px] gap-4 text-sm"
          >
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
                <Activity className="h-4 w-4 text-emerald-300" />
                Live Sync
              </div>
              <p className="mt-3 text-4xl font-semibold text-white">{metrics.totalItems || "—"}</p>
              <p className="text-sm text-slate-400">Tracked ingredients</p>
            </div>
            <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/60 to-slate-900/20 p-5">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
                <Database className="h-4 w-4 text-cyan-300" />
                API Status
              </div>
              <p className="mt-3 text-2xl font-semibold capitalize text-white">{status}</p>
              <p className="text-xs text-slate-400">Synced {formatDate(lastSynced)}</p>
            </div>
          </motion.div>
        </div>
        <div className="relative z-10 mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Suppliers",
              value: metrics.suppliers || "—",
              hint: "active partner channels",
            },
            {
              label: "Low stock alerts",
              value: metrics.lowStock || 0,
              hint: "auto-raised by Farmland",
            },
            {
              label: "Portfolio spend",
              value: metrics.totalCost ? `$${(metrics.totalCost / 1000).toFixed(1)}k` : "—",
              hint: "cost of active materials",
            },
            {
              label: "Sync window",
              value: "sub-second",
              hint: "Redux Toolkit + FastAPI",
            },
          ].map((metric) => (
            <motion.div
              key={metric.label}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-white/5 bg-white/10 p-4 text-sm text-slate-300"
            >
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">{metric.label}</p>
              <p className="mt-2 text-3xl font-semibold text-white">{metric.value}</p>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">{metric.hint}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
