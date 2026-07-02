// ─── Restaurant / Search Filters ────────────────────────────────────────────

export function filterRestaurants(restaurants, filters) {
  return restaurants.filter((restaurant) => {
    // Cuisine — case-insensitive, supports array or comma-string
    if (filters.cuisine && filters.cuisine !== "all") {
      const cuisines = Array.isArray(restaurant.cuisine)
        ? restaurant.cuisine
        : (restaurant.cuisine || "").split(",").map((c) => c.trim());
      const match = cuisines.some(
        (c) => c.toLowerCase() === filters.cuisine.toLowerCase()
      );
      if (!match) return false;
    }

    // Rating
    if (filters.rating && restaurant.rating < Number(filters.rating)) {
      return false;
    }

    // Price level
    if (
      filters.priceLevel &&
      filters.priceLevel !== "all" &&
      restaurant.priceLevel !== Number(filters.priceLevel)
    ) {
      return false;
    }

    // Delivery time
    if (
      filters.maxDeliveryTime &&
      restaurant.deliveryTimeMax > Number(filters.maxDeliveryTime)
    ) {
      return false;
    }

    // Location — case-insensitive, null-safe
    if (filters.location && filters.location !== "all") {
      const loc = (restaurant.location || "").toLowerCase();
      if (loc !== filters.location.toLowerCase()) return false;
    }

    return true;
  });
}

export function searchRestaurants(restaurants, query) {
  const term = query.trim().toLowerCase();
  if (!term) return restaurants;

  return restaurants.filter((restaurant) => {
    const cuisines = Array.isArray(restaurant.cuisine)
      ? restaurant.cuisine
      : (restaurant.cuisine || "").split(",").map((c) => c.trim());

    const inRestaurant =
      restaurant.name.toLowerCase().includes(term) ||
      cuisines.some((c) => c.toLowerCase().includes(term)) ||
      (restaurant.location || "").toLowerCase().includes(term) ||
      (restaurant.description || "").toLowerCase().includes(term);

    const menu = restaurant.menu ?? [];
    const inDishes = menu.some(
      (item) =>
        item.name.toLowerCase().includes(term) ||
        (item.category || "").toLowerCase().includes(term) ||
        (item.description || "").toLowerCase().includes(term)
    );

    return inRestaurant || inDishes;
  });
}

// ─── Food Filters ─────────────────────────────────────────────────────────────

/**
 * Filter a flat foods array (as built by buildAllFoods in FoodsPage).
 * Supports: search term, category, cuisine, vegOnly.
 */
export function filterFoods(foods, { search = "", category = "", cuisine = "", vegOnly = false } = {}) {
  const term = search.trim().toLowerCase();
  const cat = category.trim().toLowerCase();
  const cui = cuisine.trim().toLowerCase();

  return foods.filter((food) => {
    // Text search
    if (term) {
      const cuisines = Array.isArray(food.cuisine)
        ? food.cuisine
        : [food.cuisine || ""];
      const matches =
        food.name.toLowerCase().includes(term) ||
        (food.category || "").toLowerCase().includes(term) ||
        (food.description || "").toLowerCase().includes(term) ||
        food.restaurantName.toLowerCase().includes(term) ||
        cuisines.some((c) => c.toLowerCase().includes(term));
      if (!matches) return false;
    }

    // Category filter (exact, case-insensitive)
    if (cat && (food.category || "").toLowerCase() !== cat) return false;

    // Cuisine filter
    if (cui) {
      const cuisines = Array.isArray(food.cuisine)
        ? food.cuisine
        : [food.cuisine || ""];
      if (!cuisines.some((c) => c.toLowerCase().includes(cui))) return false;
    }

    // Veg only
    if (vegOnly && !food.isVeg) return false;

    return true;
  });
}

// ─── Enhanced Search Suggestions (grouped) ──────────────────────────────────

/**
 * Returns up to 12 suggestions grouped into:
 *   Restaurants | Foods | Cuisines | Categories
 */
export function getSearchSuggestions(restaurants, query) {
  const term = query.trim().toLowerCase();
  if (!term || term.length < 2) return [];

  const restaurantSuggestions = [];
  const foodSuggestions = [];
  const cuisineSuggestions = new Map();
  const categorySuggestions = new Map();

  restaurants.forEach((restaurant) => {
    // --- Restaurants ---
    if (
      restaurant.name.toLowerCase().includes(term) ||
      (restaurant.description || "").toLowerCase().includes(term)
    ) {
      const cuisines = Array.isArray(restaurant.cuisine)
        ? restaurant.cuisine
        : (restaurant.cuisine || "").split(",").map((c) => c.trim());
      restaurantSuggestions.push({
        type: "restaurant",
        group: "Restaurants",
        label: restaurant.name,
        sublabel: cuisines.join(", ") + (restaurant.location ? ` · ${restaurant.location}` : ""),
        id: restaurant.id,
      });
    }

    const cuisines = Array.isArray(restaurant.cuisine)
      ? restaurant.cuisine
      : (restaurant.cuisine || "").split(",").map((c) => c.trim());

    // --- Cuisines ---
    cuisines.forEach((cuisine) => {
      if (cuisine.toLowerCase().includes(term)) {
        cuisineSuggestions.set(cuisine.toLowerCase(), {
          type: "cuisine",
          group: "Cuisines",
          label: cuisine,
          sublabel: "Browse restaurants by cuisine",
          id: cuisine,
        });
      }
    });

    // --- Foods & Categories ---
    const menu = restaurant.menu ?? [];
    menu.forEach((item) => {
      if (
        item.name.toLowerCase().includes(term) ||
        (item.description || "").toLowerCase().includes(term)
      ) {
        foodSuggestions.push({
          type: "food",
          group: "Foods",
          label: item.name,
          sublabel: `${restaurant.name} · ${item.category || ""}`,
          id: item.id,
          restaurantId: restaurant.id,
        });
      }
      if (
        item.category &&
        item.category.toLowerCase().includes(term) &&
        !categorySuggestions.has(item.category.toLowerCase())
      ) {
        categorySuggestions.set(item.category.toLowerCase(), {
          type: "category",
          group: "Categories",
          label: item.category,
          sublabel: "Browse food category",
          id: item.category,
        });
      }
    });
  });

  // Merge groups: Restaurants (max 4), Foods (max 4), Cuisines (max 3), Categories (max 3)
  return [
    ...restaurantSuggestions.slice(0, 4),
    ...foodSuggestions.slice(0, 4),
    ...Array.from(cuisineSuggestions.values()).slice(0, 3),
    ...Array.from(categorySuggestions.values()).slice(0, 3),
  ];
}

// ─── Recommendations ─────────────────────────────────────────────────────────

export function getRecommendations(restaurants, currentId, limit = 3) {
  const current = restaurants.find((r) => r.id === currentId);
  if (!current) return restaurants.slice(0, limit);

  const currentCuisines = Array.isArray(current.cuisine)
    ? current.cuisine
    : (current.cuisine || "").split(",").map((c) => c.trim());

  return restaurants
    .filter((r) => r.id !== currentId)
    .sort((a, b) => {
      const aCuisines = Array.isArray(a.cuisine)
        ? a.cuisine
        : (a.cuisine || "").split(",").map((c) => c.trim());
      const bCuisines = Array.isArray(b.cuisine)
        ? b.cuisine
        : (b.cuisine || "").split(",").map((c) => c.trim());
      const aScore = aCuisines.filter((c) => currentCuisines.includes(c)).length;
      const bScore = bCuisines.filter((c) => currentCuisines.includes(c)).length;
      return bScore - aScore || b.rating - a.rating;
    })
    .slice(0, limit);
}

// ─── Cart Totals ──────────────────────────────────────────────────────────────

export function calculateCartTotals(items, couponCode, deliveryFee) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let discount = 0;
  let finalDeliveryFee = deliveryFee;

  if (couponCode === "SAVE10") discount = subtotal * 0.1;
  if (couponCode === "PAINT20" && subtotal >= 40) discount = subtotal * 0.2;
  if (couponCode === "FREESHIP") finalDeliveryFee = 0;

  const taxable = Math.max(subtotal - discount, 0);
  const tax = taxable * 0.08;
  const total = taxable + tax + finalDeliveryFee;

  return { subtotal, discount, tax, deliveryFee: finalDeliveryFee, total };
}
