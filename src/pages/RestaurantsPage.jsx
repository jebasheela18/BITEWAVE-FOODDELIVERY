import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import RestaurantCard from "../components/restaurant/RestaurantCard.jsx";
import RestaurantFilters from "../components/restaurant/RestaurantFilters.jsx";
import { RestaurantCardSkeleton } from "../components/ui/Skeleton.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import { restaurantService } from "../services/restaurantService.js";
import { filterRestaurants, searchRestaurants } from "../utils/filters.js";
import { SearchX } from "lucide-react";
import { Link } from "react-router-dom";

const defaultFilters = {
  cuisine: "all",
  rating: "",
  priceLevel: "all",
  maxDeliveryTime: "",
  location: "all",
};

export default function RestaurantsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  // Read cuisine and location from URL params so links like
  // /restaurants?cuisine=Italian pre-select the correct filter
  const urlCuisine = searchParams.get("cuisine") || "all";
  const urlLocation = searchParams.get("location") || "all";

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    ...defaultFilters,
    cuisine: urlCuisine,
    location: urlLocation,
  });

  // Sync filter state if URL params change (e.g. back/forward navigation, or clicking cuisine buttons)
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      cuisine: urlCuisine,
      location: urlLocation,
    }));
  }, [urlCuisine, urlLocation]);

  useEffect(() => {
    restaurantService.getAll().then(setRestaurants).finally(() => setLoading(false));
  }, []);

  // Derive unique locations dynamically from the loaded data
  const dynamicLocations = useMemo(() => {
    const locs = new Set(restaurants.map((r) => r.location).filter(Boolean));
    return Array.from(locs).sort();
  }, [restaurants]);

  // Derive unique cuisines dynamically from the loaded data
  const dynamicCuisines = useMemo(() => {
    const set = new Set();
    restaurants.forEach((r) => {
      const cuisines = Array.isArray(r.cuisine)
        ? r.cuisine
        : (r.cuisine || "").split(",").map((c) => c.trim());
      cuisines.forEach((c) => c && set.add(c));
    });
    return Array.from(set).sort();
  }, [restaurants]);

  const filtered = useMemo(() => {
    let result = searchRestaurants(restaurants, query);
    result = filterRestaurants(result, filters);
    return result;
  }, [restaurants, query, filters]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters(defaultFilters);
    setSearchParams({});
  };

  const hasActiveFilters =
    filters.cuisine !== "all" ||
    filters.location !== "all" ||
    filters.rating !== "" ||
    filters.priceLevel !== "all" ||
    filters.maxDeliveryTime !== "" ||
    query;

  // Compute the page title based on active filters
  let pageTitle = "All restaurants";
  if (query) pageTitle = `Results for "${query}"`;
  else if (filters.cuisine !== "all") pageTitle = `${filters.cuisine} restaurants`;
  else if (filters.location !== "all") pageTitle = `Restaurants in ${filters.location}`;

  return (
    <div className="section-shell py-16 pt-32">
      <div className="mb-8">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-tomato">Discover</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">{pageTitle}</h1>
        <p className="mt-2 text-neutral-500">
          {loading ? "Loading…" : `${filtered.length} place${filtered.length !== 1 ? "s" : ""} available`}
        </p>
      </div>

      <div className="mb-8 rounded-[2rem] bg-white p-6 shadow-sm dark:bg-neutral-900">
        <RestaurantFilters
          filters={filters}
          onChange={handleFilterChange}
          cuisines={dynamicCuisines}
          locations={dynamicLocations}
        />
        {hasActiveFilters && (
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-sm font-bold text-tomato transition hover:underline"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <RestaurantCardSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No restaurants found"
          description={
            filters.cuisine !== "all"
              ? `No ${filters.cuisine} restaurants available. Try a different cuisine or check the Foods page.`
              : "Try adjusting your filters or search term."
          }
          action={
            <div className="flex flex-wrap items-center justify-center gap-3">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-2 rounded-full bg-tomato px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5"
                >
                  Reset filters
                </button>
              )}
              <Link
                to="/foods"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm font-bold transition hover:-translate-y-0.5"
              >
                Browse foods instead
              </Link>
            </div>
          }
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      )}
    </div>
  );
}
