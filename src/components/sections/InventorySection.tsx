"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Filter, PlusCircle, RefreshCcw, Search, Sparkles } from "lucide-react";
import MaterialCard from "@/components/inventory/MaterialCard";
import MaterialForm from "@/components/inventory/MaterialForm";
import type { RawMaterial, RawMaterialFilters, RawMaterialPayload } from "@/lib/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  createRawMaterial,
  deleteRawMaterial,
  fetchRawMaterials,
  setFilters,
  setSpotlight,
  updateRawMaterial,
} from "@/store/slices/rawMaterialsSlice";
import { toggleCreateModal, toggleEditModal } from "@/store/slices/uiSlice";

const statuses: Array<{ label: string; value: RawMaterialFilters["status"]; accent: string }> = [
  { label: "All", value: "all", accent: "from-slate-800/40 to-slate-900/30" },
  { label: "Active", value: "active", accent: "from-emerald-500/30 to-emerald-900/20" },
  { label: "Depleted", value: "depleted", accent: "from-amber-500/30 to-amber-900/20" },
  { label: "Discontinued", value: "discontinued", accent: "from-rose-500/30 to-rose-900/20" },
];

export default function InventorySection() {
  const dispatch = useAppDispatch();
  const { items, filters, status, spotlightId } = useAppSelector((state) => state.rawMaterials);
  const { createModalOpen, editModalOpen } = useAppSelector((state) => state.ui);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<RawMaterial | null>(null);

  const supplierPool = useMemo(() => {
    const grouped = new Map<string, number>();
    items.forEach((item) => {
      const key = item.supplier ?? "Unassigned";
      grouped.set(key, (grouped.get(key) ?? 0) + 1);
    });
    return Array.from(grouped.entries()).map(([name, count]) => ({ name, count }));
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesStatus =
        !filters.status || filters.status === "all" || item.status === filters.status;
      const matchesSupplier = !filters.supplier || item.supplier === filters.supplier;
      const matchesSearch =
        !search ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        (item.description ?? "").toLowerCase().includes(search.toLowerCase());
      return matchesStatus && matchesSupplier && matchesSearch;
    });
  }, [items, filters, search]);

  const applyFilters = (updated: Partial<RawMaterialFilters>) => {
    const nextFilters = { ...filters, ...updated };
    dispatch(setFilters(nextFilters));
    dispatch(fetchRawMaterials(nextFilters));
  };

  const handleCreate = async (payload: RawMaterialPayload) => {
    await dispatch(createRawMaterial(payload)).unwrap();
    dispatch(fetchRawMaterials(filters));
    dispatch(toggleCreateModal(false));
    dispatch(setSpotlight(null));
  };

  const handleUpdate = async (payload: RawMaterialPayload) => {
    if (!selected) return;
    await dispatch(updateRawMaterial({ id: selected.id, payload })).unwrap();
    dispatch(fetchRawMaterials(filters));
    dispatch(toggleEditModal(false));
  };

  const handleDelete = async (material: RawMaterial) => {
    const confirmed = window.confirm(`Delete ${material.name}? This cannot be undone.`);
    if (!confirmed) return;
    await dispatch(deleteRawMaterial(material.id)).unwrap();
    dispatch(fetchRawMaterials(filters));
  };

  return (
    <section id="inventory" className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 lg:px-0">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Experience layer</p>
          <h2 className="mt-2 font-display text-3xl text-white">Inventory Control Board</h2>
          <p className="mt-2 max-w-2xl text-slate-400">
            Manage materials with real-time state synced from FastAPI. Redux Toolkit handles caching, optimistic UI, and all CRUD flows.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => dispatch(fetchRawMaterials(filters))}
            className="rounded-2xl border border-white/10 px-6 py-3 text-sm text-slate-200 hover:border-white/30"
          >
            <RefreshCcw className="mr-2 inline h-4 w-4" /> Sync now
          </button>
          <button
            onClick={() => dispatch(toggleCreateModal(true))}
            className="rounded-2xl bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-500 px-6 py-3 text-sm font-semibold text-slate-900"
          >
            <PlusCircle className="mr-2 inline h-4 w-4" /> New material
          </button>
        </div>
      </div>
  <div className="rounded-[32px] border border-white/5 bg-white/10 p-5 shadow-2xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {statuses.map((tab) => (
              <button
                key={tab.value}
                onClick={() => applyFilters({ status: tab.value })}
                className={`rounded-2xl border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70 transition ${
                  filters.status === tab.value ? "bg-white/10 text-white" : ""
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="flex flex-1 items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, description, supplier..."
                className="w-full rounded-3xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white focus:border-emerald-400/60 focus:outline-none"
              />
            </div>
            <button className="rounded-full border border-white/10 p-3 text-slate-300">
              <Filter className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-3 text-xs text-slate-400">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2">
            <Sparkles className="h-4 w-4 text-emerald-300" /> {items.length} materials synced
          </span>
          {supplierPool.slice(0, 5).map((supplier) => (
            <button
              key={supplier.name}
              onClick={() => applyFilters({ supplier: supplier.name === "Unassigned" ? undefined : supplier.name })}
              className={`rounded-full border border-white/10 px-4 py-2 capitalize transition ${
                filters.supplier === supplier.name ? "border-emerald-300/70 bg-emerald-400/10" : ""
              }`}
            >
              {supplier.name} • {supplier.count}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <AnimatePresence>
          {filteredItems.map((item) => (
            <MaterialCard
              key={item.id}
              material={item}
              spotlight={spotlightId === item.id}
              onEdit={(material) => {
                setSelected(material);
                dispatch(toggleEditModal(true));
              }}
              onDelete={handleDelete}
            />
          ))}
        </AnimatePresence>
        {filteredItems.length === 0 && (
          <div className="rounded-[32px] border border-dashed border-white/15 p-10 text-center text-slate-400">
            Nothing here yet. Try syncing or creating a new material.
          </div>
        )}
      </div>

      <Dialog.Root open={createModalOpen} onOpenChange={(open) => dispatch(toggleCreateModal(open))}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur" />
          <Dialog.Content className="fixed left-1/2 top-1/2 w-[90vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-[32px] border border-white/10 bg-slate-950/90 p-8 shadow-2xl">
            <Dialog.Title className="font-display text-2xl">Create material</Dialog.Title>
            <p className="mb-6 text-sm text-slate-400">Fields map 1:1 with the FastAPI schema.</p>
            <MaterialForm mode="create" onSubmit={handleCreate} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root open={editModalOpen} onOpenChange={(open) => dispatch(toggleEditModal(open))}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur" />
          <Dialog.Content className="fixed left-1/2 top-1/2 w-[90vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-[32px] border border-white/10 bg-slate-950/90 p-8 shadow-2xl">
            <Dialog.Title className="font-display text-2xl">Edit material</Dialog.Title>
            <p className="mb-6 text-sm text-slate-400">Update quantities, supplier or pricing.</p>
            <MaterialForm mode="edit" defaultValues={selected} onSubmit={handleUpdate} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
