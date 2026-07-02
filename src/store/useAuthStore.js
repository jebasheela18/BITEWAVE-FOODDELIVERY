import { create } from "zustand";
import { persist } from "zustand/middleware";
import { authService } from "../services/authService.js";
import { supabase } from "../supabaseClient.js";
import { STORAGE_KEYS } from "../utils/constants.js";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      error: null,
      /** True once the initial Supabase session check has resolved. */
      sessionChecked: false,

      /** Restore session on app start and subscribe to auth state changes. */
      initAuth: () => {
        // onAuthStateChange fires immediately with the current session
        // (INITIAL_SESSION event), so we rely on it as the single source
        // of truth and mark sessionChecked once that first event arrives.
        const { data: listener } = supabase.auth.onAuthStateChange(
          (_event, session) => {
            if (session?.user) {
              const user = {
                id: session.user.id,
                email: session.user.email,
                name: session.user.user_metadata?.name ?? session.user.email,
                role: session.user.user_metadata?.role ?? "customer",
                addresses: [],
                paymentMethods: [],
              };
              set({ user, sessionChecked: true });
            } else {
              set({ user: null, sessionChecked: true });
            }
          }
        );

        // Return unsubscribe function so the caller can clean up
        return () => listener?.subscription?.unsubscribe();
      },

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

      logout: async () => {
        await authService.logout();
        set({ user: null, error: null });
      },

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
