import { RawMaterial } from "@/lib/types";
import { format } from "date-fns";

export const formatCurrency = (value?: number | null) => {
  if (value === null || value === undefined) return "-";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatUnit = (material: RawMaterial) => `${material.quantity} ${material.unit}`;

export const formatDate = (value?: string | null) => {
  if (!value) return "--";
  try {
    return format(new Date(value), "MMM d, yyyy");
  } catch (error) {
    return value;
  }
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case "active":
      return "from-emerald-400/90 to-emerald-600/90 text-emerald-50";
    case "depleted":
      return "from-amber-400/90 to-amber-600/90 text-amber-50";
    case "discontinued":
      return "from-rose-400/90 to-rose-600/90 text-rose-50";
    default:
      return "from-slate-400/90 to-slate-600/90 text-white";
  }
};

export const getHealthLabel = (material: RawMaterial) => {
  if (!material.minStockLevel) return "Tracked";
  if (material.quantity <= (material.minStockLevel ?? 0)) return "Alert";
  if (material.quantity <= (material.minStockLevel ?? 0) * 1.5) return "Monitor";
  return "Healthy";
};

export const getHealthColor = (material: RawMaterial) => {
  const label = getHealthLabel(material);
  if (label === "Alert") return "text-rose-400";
  if (label === "Monitor") return "text-amber-300";
  return "text-emerald-300";
};

export const groupBySupplier = (items: RawMaterial[]) => {
  return items.reduce<Record<string, RawMaterial[]>>((acc, item) => {
    const key = item.supplier ?? "Unassigned";
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});
};
