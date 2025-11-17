import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RawMaterial, RawMaterialFilters, RawMaterialPayload, StatusEnum } from "@/lib/types";
import * as api from "@/lib/api";

interface RawMaterialsState {
  items: RawMaterial[];
  status: "idle" | "loading" | "succeeded" | "failed";
  filters: RawMaterialFilters;
  error?: string;
  spotlightId?: string | null;
  lastSynced?: string | null;
}

const initialState: RawMaterialsState = {
  items: [],
  status: "idle",
  filters: { status: "all" },
  spotlightId: null,
  lastSynced: null,
};

export const fetchRawMaterials = createAsyncThunk<RawMaterial[], RawMaterialFilters | undefined>(
  "rawMaterials/fetchAll",
  async (filters, { rejectWithValue }) => {
    try {
      return await api.fetchRawMaterials(filters);
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

export const createRawMaterial = createAsyncThunk<RawMaterial, RawMaterialPayload>(
  "rawMaterials/create",
  async (payload, { rejectWithValue }) => {
    try {
      const composed: RawMaterialPayload = {
        ...payload,
        status: (payload.status ?? "active") as StatusEnum,
        createdBy: payload.createdBy ?? "ChefBot",
      };
      return await api.createRawMaterial(composed);
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

export const updateRawMaterial = createAsyncThunk<RawMaterial, { id: string; payload: RawMaterialPayload }>(
  "rawMaterials/update",
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      return await api.updateRawMaterial(id, payload);
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

export const deleteRawMaterial = createAsyncThunk<string, string>(
  "rawMaterials/delete",
  async (id, { rejectWithValue }) => {
    try {
      await api.deleteRawMaterial(id);
      return id;
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

const rawMaterialsSlice = createSlice({
  name: "rawMaterials",
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<RawMaterialFilters>) => {
      state.filters = action.payload;
    },
    setSpotlight: (state, action: PayloadAction<string | null>) => {
      state.spotlightId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRawMaterials.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchRawMaterials.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
        state.lastSynced = new Date().toISOString();
      })
      .addCase(fetchRawMaterials.rejected, (state, action) => {
        state.status = "failed";
        state.error = (action.payload as string) ?? action.error.message;
      })
      .addCase(createRawMaterial.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.spotlightId = action.payload.id;
      })
      .addCase(updateRawMaterial.fulfilled, (state, action) => {
        const idx = state.items.findIndex((item) => item.id === action.payload.id);
        if (idx >= 0) {
          state.items[idx] = action.payload;
          state.spotlightId = action.payload.id;
        }
      })
      .addCase(deleteRawMaterial.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export const { setFilters, setSpotlight } = rawMaterialsSlice.actions;
export default rawMaterialsSlice.reducer;
