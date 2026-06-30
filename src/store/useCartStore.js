import { create } from "zustand";
import { persist } from "zustand/middleware";
import { COUPONS, DELIVERY_FEE, STORAGE_KEYS } from "../utils/constants.js";
import { calculateCartTotals } from "../utils/filters.js";

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      couponCode: "",
      restaurantId: null,

      addItem: (item) => {
        const { items, restaurantId } = get();
        if (restaurantId && restaurantId !== item.restaurantId) {
          set({ items: [], restaurantId: item.restaurantId, couponCode: "" });
        }
        const existing = get().items.find((i) => i.id === item.id);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
            restaurantId: item.restaurantId,
          });
        } else {
          set({
            items: [...get().items, { ...item, quantity: 1 }],
            restaurantId: item.restaurantId,
          });
        }
      },

      removeItem: (id) => {
        const items = get().items.filter((i) => i.id !== id);
        set({ items, restaurantId: items.length ? get().restaurantId : null });
      },

      updateQuantity: (id, quantity) => {
        if (quantity < 1) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((i) => (i.id === id ? { ...i, quantity } : i)),
        });
      },

      applyCoupon: (code) => {
        const upper = code.toUpperCase().trim();
        if (!COUPONS[upper]) return { success: false, message: "Invalid coupon code" };
        set({ couponCode: upper });
        return { success: true, message: COUPONS[upper].label };
      },

      clearCoupon: () => set({ couponCode: "" }),

      clearCart: () => set({ items: [], couponCode: "", restaurantId: null }),

      getItemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      getTotals: () => calculateCartTotals(get().items, get().couponCode, DELIVERY_FEE),
    }),
    { name: STORAGE_KEYS.cart }
  )
);
