import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  createModalOpen: boolean;
  editModalOpen: boolean;
  theme: "light" | "dark";
  toast?: { title: string; description?: string; tone?: "success" | "error" } | null;
}

const initialState: UiState = {
  createModalOpen: false,
  editModalOpen: false,
  theme: "dark",
  toast: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleCreateModal: (state, action: PayloadAction<boolean | undefined>) => {
      state.createModalOpen = action.payload ?? !state.createModalOpen;
    },
    toggleEditModal: (state, action: PayloadAction<boolean | undefined>) => {
      state.editModalOpen = action.payload ?? !state.editModalOpen;
    },
    setTheme: (state, action: PayloadAction<"light" | "dark">) => {
      state.theme = action.payload;
    },
    setToast: (state, action: PayloadAction<UiState["toast"]>) => {
      state.toast = action.payload;
    },
  },
});

export const { toggleCreateModal, toggleEditModal, setTheme, setToast } = uiSlice.actions;
export default uiSlice.reducer;
