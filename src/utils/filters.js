export function filterRestaurants(restaurants, filters) {
  return restaurants.filter((restaurant) => {
    if (filters.cuisine && filters.cuisine !== "all" && !restaurant.cuisine.includes(filters.cuisine)) {
      return false;
    }
    if (filters.rating && restaurant.rating < Number(filters.rating)) {
      return false;
    }
    if (filters.priceLevel && filters.priceLevel !== "all" && restaurant.priceLevel !== Number(filters.priceLevel)) {
      return false;
    }
    if (filters.maxDeliveryTime && restaurant.deliveryTimeMax > Number(filters.maxDeliveryTime)) {
      return false;
    }
    if (filters.location && filters.location !== "all" && restaurant.location !== filters.location) {
      return false;
    }
    return true;
  });
}

export function searchRestaurants(restaurants, query) {
  const term = query.trim().toLowerCase();
  if (!term) return restaurants;

  return restaurants.filter((restaurant) => {
    const inRestaurant =
      restaurant.name.toLowerCase().includes(term) ||
      restaurant.cuisine.some((c) => c.toLowerCase().includes(term)) ||
      restaurant.location.toLowerCase().includes(term);

    const inDishes = restaurant.menu.some(
      (item) =>
        item.name.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term)
    );

    return inRestaurant || inDishes;
  });
}

export function getSearchSuggestions(restaurants, query) {
  const term = query.trim().toLowerCase();
  if (!term || term.length < 2) return [];

  const suggestions = new Map();

  restaurants.forEach((restaurant) => {
    if (restaurant.name.toLowerCase().includes(term)) {
      suggestions.set(`r-${restaurant.id}`, {
        type: "restaurant",
        label: restaurant.name,
        sublabel: restaurant.cuisine.join(", "),
        id: restaurant.id,
      });
    }
    restaurant.cuisine.forEach((cuisine) => {
      if (cuisine.toLowerCase().includes(term)) {
        suggestions.set(`c-${cuisine}`, {
          type: "cuisine",
          label: cuisine,
          sublabel: "Cuisine",
          id: cuisine,
        });
      }
    });
    restaurant.menu.forEach((item) => {
      if (item.name.toLowerCase().includes(term)) {
        suggestions.set(`d-${item.id}`, {
          type: "dish",
          label: item.name,
          sublabel: restaurant.name,
          id: item.id,
          restaurantId: restaurant.id,
        });
      }
    });
  });

  return Array.from(suggestions.values()).slice(0, 8);
}

export function getRecommendations(restaurants, currentId, limit = 3) {
  const current = restaurants.find((r) => r.id === currentId);
  if (!current) return restaurants.slice(0, limit);

  return restaurants
    .filter((r) => r.id !== currentId)
    .sort((a, b) => {
      const aScore = a.cuisine.filter((c) => current.cuisine.includes(c)).length;
      const bScore = b.cuisine.filter((c) => current.cuisine.includes(c)).length;
      return bScore - aScore || b.rating - a.rating;
    })
    .slice(0, limit);
}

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
