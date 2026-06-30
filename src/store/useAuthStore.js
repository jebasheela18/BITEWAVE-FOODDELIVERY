import { create } from "zustand";
import { persist } from "zustand/middleware";
import { authService } from "../services/authService.js";
import { STORAGE_KEYS } from "../utils/constants.js";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const user = await authService.login(email, password);
          set({ user, isLoading: false });
          return user;
        } catch (error) {
          set({ error: error.message, isLoading: false });
          throw error;
        }
      },

      signup: async (data) => {
        set({ isLoading: true, error: null });
        try {
          const user = await authService.signup(data);
          set({ user, isLoading: false });
          return user;
        } catch (error) {
          set({ error: error.message, isLoading: false });
          throw error;
        }
      },

      logout: () => set({ user: null, error: null }),

      updateProfile: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),

      clearError: () => set({ error: null }),
    }),
    { name: STORAGE_KEYS.auth, partialize: (state) => ({ user: state.user }) }
  )
);

export const selectIsAuthenticated = (state) => Boolean(state.user);
export const selectIsAdmin = (state) => state.user?.role === "admin";
