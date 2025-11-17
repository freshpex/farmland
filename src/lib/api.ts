import { RawMaterial, RawMaterialFilters, RawMaterialPayload } from "@/lib/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }
  return response.json() as Promise<T>;
}

const buildQuery = (filters?: RawMaterialFilters) => {
  if (!filters) return "";
  const params = new URLSearchParams();
  if (filters.status && filters.status !== "all") params.append("status", filters.status);
  if (filters.supplier) params.append("supplier", filters.supplier);
  if (filters.search) params.append("search", filters.search);
  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
};

export async function fetchRawMaterials(filters?: RawMaterialFilters): Promise<RawMaterial[]> {
  const res = await fetch(`${BASE_URL}/raw-materials${buildQuery(filters)}`, {
    next: { revalidate: 0 },
  });
  return handleResponse<RawMaterial[]>(res);
}

export async function createRawMaterial(payload: RawMaterialPayload): Promise<RawMaterial> {
  const res = await fetch(`${BASE_URL}/raw-materials`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<RawMaterial>(res);
}

export async function updateRawMaterial(id: string, payload: RawMaterialPayload): Promise<RawMaterial> {
  const res = await fetch(`${BASE_URL}/raw-materials/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<RawMaterial>(res);
}

export async function deleteRawMaterial(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/raw-materials/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    const message = await res.text();
    throw new Error(message || `Failed to delete material ${id}`);
  }
}
