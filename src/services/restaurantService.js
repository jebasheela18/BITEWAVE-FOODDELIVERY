import { mockRestaurants } from "../data/mockData.js";
import { ApiError, apiRequest } from "./api.js";

export const restaurantService = {
  async getAll() {
    return apiRequest(() => [...mockRestaurants]);
  },

  async getById(id) {
    return apiRequest(() => {
      const restaurant = mockRestaurants.find((r) => r.id === id);
      if (!restaurant) throw new ApiError("Restaurant not found", 404);
      return restaurant;
    });
  },

  async search(query) {
    return apiRequest(() => {
      const term = query.trim().toLowerCase();
      if (!term) return mockRestaurants;
      return mockRestaurants.filter(
        (r) =>
          r.name.toLowerCase().includes(term) ||
          r.cuisine.some((c) => c.toLowerCase().includes(term)) ||
          r.menu.some((m) => m.name.toLowerCase().includes(term))
      );
    }, { delay: 200 });
  },
};
