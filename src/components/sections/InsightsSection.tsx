"use client";

import { motion } from "framer-motion";
import { TrendingUp, Waves } from "lucide-react";
import {
  Area,
  AreaChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { useMemo } from "react";
import { useAppSelector } from "@/store/hooks";
import { groupBySupplier } from "@/lib/utils";

export default function InsightsSection() {
  const { items } = useAppSelector((state) => state.rawMaterials);

  const chartData = useMemo(() => {
    if (!items.length) {
      // Deterministic placeholder data when no items exist
      return {
        velocity: [
          { day: 1, quantity: 45 },
          { day: 2, quantity: 38 },
          { day: 3, quantity: 52 },
          { day: 4, quantity: 41 },
          { day: 5, quantity: 56 },
          { day: 6, quantity: 48 },
          { day: 7, quantity: 50 },
        ],
        supplierSpread: [{ name: "N/A", value: 100, fill: "#34d399" }],
      };
    }

    const velocity = items
      .slice(0, 7)
      .map((item, index) => ({ day: index + 1, quantity: item.quantity }));

    const supplierSpread = Object.entries(groupBySupplier(items)).map(([name, group]) => ({
      name,
      value: group.reduce((acc, entry) => acc + entry.quantity, 0),
      fill: gradientFromIndex(name.length),
    }));

    return { velocity, supplierSpread };
  }, [items]);

  return (
  <section id="insights" className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 lg:flex-row lg:gap-10 lg:px-0">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
  className="flex-1 rounded-[32px] border border-white/5 bg-white/10 p-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Flow velocity</p>
            <h3 className="font-display text-2xl text-white">Demand arcs</h3>
          </div>
          <div className="rounded-full border border-white/10 px-4 py-2 text-xs text-emerald-300">
            <TrendingUp className="mr-1 inline h-4 w-4" /> +18% stability
          </div>
        </div>
        <div className="mt-6 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData.velocity} margin={{ left: 0, right: 0, top: 16, bottom: 0 }}>
              <defs>
                <linearGradient id="colorQuantity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6ee7b7" stopOpacity={0.8} />
                  <stop offset="80%" stopColor="#0f172a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#94a3b8" tickLine={false} axisLine={false} tickMargin={12} />
              <Tooltip
                contentStyle={{
                  background: "rgba(15,23,42,.9)",
                  borderRadius: 16,
                  border: "1px solid rgba(255,255,255,.1)",
                }}
              />
              <Area
                type="monotone"
                dataKey="quantity"
                stroke="#34d399"
                strokeWidth={2}
                fill="url(#colorQuantity)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex-1 rounded-[32px] border border-white/5 bg-gradient-to-br from-slate-900/70 to-slate-900/30 p-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Supplier gravity</p>
            <h3 className="font-display text-2xl text-white">Cluster map</h3>
          </div>
          <div className="rounded-full border border-white/10 px-4 py-2 text-xs text-sky-300">
            <Waves className="mr-1 inline h-4 w-4" /> Balanced
          </div>
        </div>
        <div className="mt-6 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              innerRadius="20%"
              outerRadius="90%"
              barSize={14}
              data={chartData.supplierSpread}
              startAngle={90}
              endAngle={-270}
            >
              <RadialBar dataKey="value" background cornerRadius={50} />
              <Tooltip
                contentStyle={{
                  background: "rgba(15,23,42,.9)",
                  borderRadius: 16,
                  border: "1px solid rgba(255,255,255,.1)",
                }}
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-6 grid gap-3 text-sm text-slate-300">
          {chartData.supplierSpread.slice(0, 4).map((entry) => (
            <div key={entry.name} className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/10 p-3">
              <span>{entry.name}</span>
              <span className="text-white">{Math.round(entry.value)} units</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function gradientFromIndex(seed: number) {
  const palette = ["#34d399", "#38bdf8", "#f472b6", "#facc15", "#c084fc"];
  return palette[seed % palette.length];
}
