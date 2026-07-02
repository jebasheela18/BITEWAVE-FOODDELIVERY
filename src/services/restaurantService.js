import { supabase } from '../supabaseClient.js';
import { mockRestaurants } from '../data/mockData.js';

// ─── Module-level cache to prevent repeated API calls ────────────────────────
let _cache = null;
let _cacheTime = 0;
const CACHE_TTL = 60_000; // 1 minute

function isCacheValid() {
  return _cache && Date.now() - _cacheTime < CACHE_TTL;
}

function invalidateCache() {
  _cache = null;
  _cacheTime = 0;
}

// ─── Image Fallback Helper ───────────────────────────────────────────────────

function getFallbackFoodImage(name, category) {
  const n = (name || "").toLowerCase();
  const c = (category || "").toLowerCase();

  if (n.includes("pizza") || c.includes("pizza")) {
    return "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80";
  }
  if (n.includes("burger") || c.includes("burger") || c.includes("burgers")) {
    return "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80";
  }
  if (n.includes("sushi") || n.includes("maki") || n.includes("nigiri") || n.includes("roll") || c.includes("sushi")) {
    return "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80";
  }
  if (n.includes("ramen") || n.includes("noodle") || c.includes("ramen") || c.includes("noodles")) {
    return "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80";
  }
  if (n.includes("curry") || n.includes("biryani") || n.includes("tikka") || n.includes("paneer") || n.includes("dal") || c.includes("curries") || c.includes("biryani")) {
    return "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80";
  }
  if (n.includes("salad") || n.includes("bowl") || c.includes("salads") || c.includes("bowls")) {
    return "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80";
  }
  if (n.includes("taco") || n.includes("quesadilla") || n.includes("nacho") || n.includes("fajita") || c.includes("tacos")) {
    return "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80";
  }
  if (n.includes("dessert") || n.includes("tiramisu") || n.includes("mochi") || n.includes("chocolate") || n.includes("sweet") || n.includes("cake") || n.includes("churros") || n.includes("brownie") || c.includes("desserts")) {
    return "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80";
  }
  if (n.includes("drink") || n.includes("juice") || n.includes("coffee") || n.includes("shake") || n.includes("beer") || n.includes("lemonade") || n.includes("latte") || n.includes("lassi") || n.includes("horchata") || c.includes("drinks") || c.includes("beverages")) {
    return "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=600&q=80";
  }
  if (n.includes("sandwich") || c.includes("sandwiches")) {
    return "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80";
  }
  if (n.includes("soup") || c.includes("soups")) {
    return "https://images.unsplash.com/photo-1547592165-e1d17fed6005?auto=format&fit=crop&w=600&q=80";
  }
  if (n.includes("wrap") || c.includes("wraps")) {
    return "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80";
  }
  if (n.includes("prawn") || n.includes("fish") || n.includes("scallop") || n.includes("seafood") || c.includes("seafood")) {
    return "https://images.unsplash.com/photo-1579631542720-3a87824ff8c9?auto=format&fit=crop&w=600&q=80";
  }

  // Deterministic general fallbacks
  const fallbacks = [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=600&q=80",
  ];
  const charCodeSum = n.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return fallbacks[charCodeSum % fallbacks.length];
}

// ─── Mappers ─────────────────────────────────────────────────────────────────

function mapMenuItem(item) {
  const imageUrl = item.image_url ?? item.image;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    description: item.description,
    price: item.price,
    image: imageUrl && imageUrl.trim().startsWith("http") ? imageUrl : getFallbackFoodImage(item.name, item.category),
    isPopular: item.is_popular ?? item.isPopular ?? false,
    isAvailable: item.is_available ?? item.isAvailable ?? true,
  };
}

function mapReview(review) {
  return {
    id: review.id,
    user: review.user_id ?? review.user,
    rating: review.rating,
    text: review.text,
    date: review.created_at ?? review.date,
  };
}

function mapRestaurant(row) {
  return {
    ...row,
    cuisine: row.restaurant_cuisines?.map((c) => c.cuisine) ?? row.cuisine ?? [],
    image: row.image_url ?? row.image,
    deliveryTimeMin: row.delivery_time_min ?? row.deliveryTimeMin,
    deliveryTimeMax: row.delivery_time_max ?? row.deliveryTimeMax,
    priceLevel: row.price_level ?? row.priceLevel,
    reviewCount: row.review_count ?? row.reviewCount,
    menu: (row.menu_items ?? row.menu ?? []).map(mapMenuItem),
    reviews: (row.reviews ?? []).map(mapReview),
  };
}

// ─── Supabase availability check ─────────────────────────────────────────────

let _supabaseAvailable = null; // null = unknown, true/false after first attempt

async function checkSupabaseAvailable() {
  if (_supabaseAvailable !== null) return _supabaseAvailable;

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey || supabaseUrl === 'your-supabase-url') {
    _supabaseAvailable = false;
    return false;
  }

  try {
    const { error } = await supabase
      .from('restaurants')
      .select('id')
      .limit(1);
    _supabaseAvailable = !error;
  } catch {
    _supabaseAvailable = false;
  }
  return _supabaseAvailable;
}

// ─── Service ─────────────────────────────────────────────────────────────────

export const restaurantService = {
  async getAll() {
    if (isCacheValid()) return _cache;

    const available = await checkSupabaseAvailable();

    if (available) {
      try {
        const { data, error } = await supabase
          .from('restaurants')
          .select('*, restaurant_cuisines(cuisine), menu_items(*), reviews(*)');
        if (error) throw error;
        const result = data.map(mapRestaurant);
        _cache = result;
        _cacheTime = Date.now();
        return result;
      } catch (err) {
        console.warn('[restaurantService] Supabase error, falling back to mock data:', err.message);
      }
    }

    const result = mockRestaurants.map(mapRestaurant);
    _cache = result;
    _cacheTime = Date.now();
    return result;
  },

  async getById(id) {
    if (isCacheValid()) {
      const found = _cache.find((r) => r.id === id);
      if (found) return found;
    }

    const available = await checkSupabaseAvailable();

    if (available) {
      try {
        const { data, error } = await supabase
          .from('restaurants')
          .select('*, restaurant_cuisines(cuisine), menu_items(*), reviews(*)')
          .eq('id', id)
          .single();
        if (error) throw error;
        return mapRestaurant(data);
      } catch (err) {
        console.warn('[restaurantService] Supabase getById error, falling back to mock data:', err.message);
      }
    }

    const mock = mockRestaurants.find((r) => r.id === id);
    return mock ? mapRestaurant(mock) : null;
  },

  async search(query) {
    const term = query.trim();
    if (!term) return this.getAll();

    const all = await this.getAll();
    const lower = term.toLowerCase();
    return all.filter((r) => {
      const cuisines = Array.isArray(r.cuisine)
        ? r.cuisine
        : (r.cuisine || '').split(',').map((c) => c.trim());
      return (
        r.name.toLowerCase().includes(lower) ||
        cuisines.some((c) => c.toLowerCase().includes(lower)) ||
        (r.location || '').toLowerCase().includes(lower) ||
        (r.menu ?? []).some(
          (item) =>
            item.name.toLowerCase().includes(lower) ||
            (item.category || '').toLowerCase().includes(lower)
        )
      );
    });
  },

  invalidateCache,
};