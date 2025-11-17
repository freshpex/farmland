"use client";

import { motion } from "framer-motion";
import { Edit, Leaf, Trash2 } from "lucide-react";
import type { RawMaterial } from "@/lib/types";
import { formatCurrency, formatDate, getHealthColor, getHealthLabel } from "@/lib/utils";

interface MaterialCardProps {
  material: RawMaterial;
  spotlight?: boolean;
  onEdit: (material: RawMaterial) => void;
  onDelete: (material: RawMaterial) => void;
}

export default function MaterialCard({ material, spotlight, onEdit, onDelete }: MaterialCardProps) {
  const lowStock = material.minStockLevel && material.quantity <= material.minStockLevel;

  return (
    <motion.div
      layout
      whileHover={{ y: -4, scale: 1.005 }}
  className={`group relative overflow-hidden rounded-[32px] border border-white/5 bg-white/10 p-6 transition-all ${
        spotlight ? "ring-2 ring-emerald-400/60" : ""
      }`}
    >
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{material.unit}</p>
          <h3 className="mt-2 font-display text-2xl text-white">{material.name}</h3>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <Leaf className={`h-4 w-4 ${getHealthColor(material)}`} />
          {getHealthLabel(material)}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-slate-400">
        <div>
          <p className="text-xs uppercase tracking-[0.35em]">Quantity</p>
          <p className="mt-1 text-2xl font-semibold text-white">
            {material.quantity}
            <span className="text-sm text-slate-400"> {material.unit}</span>
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.35em]">Supplier</p>
          <p className="mt-1 text-base text-white/90">{material.supplier ?? "Unassigned"}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.35em]">Valuation</p>
          <p className="mt-1 text-xl font-semibold text-emerald-300">{formatCurrency(material.cost)}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.35em]">Status</p>
          <p className="mt-1 text-white capitalize">{material.status}</p>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
        <span>Updated {formatDate(material.updatedAt)}</span>
        {lowStock && <span className="text-amber-300">Below safety stock</span>}
      </div>
      <div className="mt-6 flex items-center gap-3 text-sm">
        <button
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/15 px-4 py-2 text-white/80 transition hover:border-emerald-300/60 hover:text-white"
          onClick={() => onEdit(material)}
        >
          <Edit className="h-4 w-4" /> Edit
        </button>
        <button
          className="rounded-2xl border border-rose-500/40 px-4 py-2 text-rose-200 transition hover:bg-rose-500/10"
          onClick={() => onDelete(material)}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      <motion.span
        layoutId={`glow-${material.id}`}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(45, 253, 205, 0.18), transparent 50%), radial-gradient(circle at 80% 0%, rgba(255, 72, 173, 0.12), transparent 45%)",
        }}
      />
    </motion.div>
  );
}
