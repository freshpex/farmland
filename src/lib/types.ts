export type StatusEnum = "active" | "depleted" | "discontinued";
export type UnitEnum = "kg" | "g" | "l" | "ml" | "pcs" | "bag" | "box" | "bottle" | "pack";

export interface RawMaterial {
  id: string;
  name: string;
  quantity: number;
  unit: UnitEnum;
  supplier?: string | null;
  cost?: number | null;
  minStockLevel?: number | null;
  description?: string | null;
  status: StatusEnum;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy?: string | null;
  lastStockUpdate?: string | null;
}

export interface RawMaterialPayload {
  name: string;
  quantity: number;
  unit: UnitEnum;
  supplier?: string | null;
  cost?: number | null;
  minStockLevel?: number | null;
  description?: string | null;
  status?: StatusEnum;
  createdBy?: string;
  updatedBy?: string;
}

export interface RawMaterialFilters {
  status?: StatusEnum | "all";
  supplier?: string;
  search?: string;
}

export interface ApiError {
  message: string;
  status?: number;
}
