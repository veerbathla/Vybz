import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("Vybz-theme") || "forest",
  setTheme: (theme) => {
    localStorage.setItem("Vybz-theme", theme);
    set({ theme });
  },
}));