"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader, Plus } from "lucide-react";
import type { RawMaterial, RawMaterialPayload, StatusEnum, UnitEnum } from "@/lib/types";

const schema = z.object({
  name: z.string().min(2, "Enter a material name"),
  quantity: z.coerce.number().positive(),
  unit: z.custom<UnitEnum>(),
  supplier: z.string().optional(),
  cost: z.coerce.number().optional(),
  minStockLevel: z.coerce.number().optional(),
  description: z.string().optional(),
  status: z.custom<StatusEnum>().default("active" as StatusEnum),
  createdBy: z.string().min(2).optional(),
  updatedBy: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface MaterialFormProps {
  mode: "create" | "edit";
  defaultValues?: RawMaterial | null;
  onSubmit: (values: RawMaterialPayload) => Promise<void>;
}

const units: UnitEnum[] = ["kg", "g", "l", "ml", "pcs", "bag", "box", "bottle", "pack"];
const statuses: StatusEnum[] = ["active", "depleted", "discontinued"];

export default function MaterialForm({ mode, defaultValues, onSubmit }: MaterialFormProps) {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues
      ? {
          name: defaultValues.name,
          quantity: defaultValues.quantity,
          unit: defaultValues.unit,
          supplier: defaultValues.supplier ?? undefined,
          cost: defaultValues.cost ?? undefined,
          minStockLevel: defaultValues.minStockLevel ?? undefined,
          description: defaultValues.description ?? undefined,
          status: defaultValues.status,
          createdBy: defaultValues.createdBy,
          updatedBy: defaultValues.updatedBy ?? undefined,
        }
      : { status: "active" as StatusEnum, unit: "kg", quantity: 1 },
  });

  const submitting = form.formState.isSubmitting;

  const handleSubmit = async (values: FormData) => {
    await onSubmit(values);
    form.reset();
  };

  return (
    <form className="space-y-5" onSubmit={form.handleSubmit(handleSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Material name" error={form.formState.errors.name?.message}>
          <input
            {...form.register("name")}
            placeholder="Golden Basmati"
            className="input"
          />
        </Field>
        <Field label="Supplier" error={form.formState.errors.supplier?.message}>
          <input {...form.register("supplier")} placeholder="Harvest Labs" className="input" />
        </Field>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Field label="Quantity" error={form.formState.errors.quantity?.message}>
          <input type="number" step="0.01" {...form.register("quantity")} className="input" />
        </Field>
        <Field label="Unit">
          <select {...form.register("unit")} className="input">
            {units.map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Status">
          <select {...form.register("status")} className="input capitalize">
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Field label="Cost" error={form.formState.errors.cost?.message}>
          <input type="number" {...form.register("cost")} className="input" />
        </Field>
        <Field label="Minimum stock" error={form.formState.errors.minStockLevel?.message}>
          <input type="number" {...form.register("minStockLevel")} className="input" />
        </Field>
        <Field label="Created by" error={form.formState.errors.createdBy?.message}>
          <input {...form.register("createdBy")} placeholder="Chef Rivera" className="input" />
        </Field>
      </div>
      <Field label="Description">
        <textarea {...form.register("description")} rows={3} className="input" placeholder="Organic long-grain rice." />
      </Field>
      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-500 px-5 py-3 font-semibold text-slate-900 disabled:opacity-70"
      >
        {submitting ? <Loader className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
        {mode === "create" ? "Create Material" : "Save Changes"}
      </motion.button>
    </form>
  );
}

interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, error, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-2 text-sm">
      <span className="text-xs uppercase tracking-[0.35em] text-slate-500">{label}</span>
      {children}
      {error && <span className="text-xs text-rose-300">{error}</span>}
    </label>
  );
}
