import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "../utils/constants.js";

export const usePreferencesStore = create(
  persist(
    (set, get) => ({
      location: "Downtown",
      recentlyViewed: [],
      theme: "light",

      setLocation: (location) => set({ location }),
      toggleTheme: () => set({ theme: get().theme === "dark" ? "light" : "dark" }),

      addRecentlyViewed: (restaurantId) => {
        const filtered = get().recentlyViewed.filter((id) => id !== restaurantId);
        set({ recentlyViewed: [restaurantId, ...filtered].slice(0, 10) });
      },
    }),
    { name: STORAGE_KEYS.preferences }
  )
);
