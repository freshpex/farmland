import { configureStore } from "@reduxjs/toolkit";
import rawMaterialsReducer from "@/store/slices/rawMaterialsSlice";
import uiReducer from "@/store/slices/uiSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      rawMaterials: rawMaterialsReducer,
      ui: uiReducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
