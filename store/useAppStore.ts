"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { THEME_STORAGE_KEY } from "./constants";

type ThemeMode = "light" | "dark";

interface AppState {
  lastViewedMerchantId: string | null;
  theme: ThemeMode;
  setLastViewedMerchantId: (id: string) => void;
  setTheme: (theme: ThemeMode) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      lastViewedMerchantId: null,
      theme: "light",
      setLastViewedMerchantId: (id) => set({ lastViewedMerchantId: id }),
      setTheme: (theme) => set({ theme })
    }),
    { name: THEME_STORAGE_KEY }
  )
);
