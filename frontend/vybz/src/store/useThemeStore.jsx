import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("Vybz-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("Vybz-theme", forest);
    set({ theme });
  },
}));