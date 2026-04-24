import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ThemeMode } from "../types/domain";

interface UIState {
  theme: ThemeMode;
  focusMode: boolean;
  notificationsEnabled: boolean;
  compactMode: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  toggleFocusMode: () => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setCompactMode: (enabled: boolean) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      focusMode: false,
      notificationsEnabled: true,
      compactMode: false,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set({ theme: get().theme === "dark" ? "light" : "dark" }),
      toggleFocusMode: () => set({ focusMode: !get().focusMode }),
      setNotificationsEnabled: (enabled) => set({ notificationsEnabled: enabled }),
      setCompactMode: (enabled) => set({ compactMode: enabled }),
    }),
    { name: "flowzen-ui" },
  ),
);
