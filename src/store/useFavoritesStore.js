import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "../utils/constants.js";

export const useFavoritesStore = create(
  persist(
    (set, get) => ({
      ids: [],

      toggle: (restaurantId) => {
        const { ids } = get();
        if (ids.includes(restaurantId)) {
          set({ ids: ids.filter((id) => id !== restaurantId) });
        } else {
          set({ ids: [...ids, restaurantId] });
        }
      },

      isFavorite: (restaurantId) => get().ids.includes(restaurantId),

      remove: (restaurantId) =>
        set({ ids: get().ids.filter((id) => id !== restaurantId) }),

      count: () => get().ids.length,
    }),
    { name: STORAGE_KEYS.favorites }
  )
);
