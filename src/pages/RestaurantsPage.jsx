import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import RestaurantCard from "../components/restaurant/RestaurantCard.jsx";
import RestaurantFilters from "../components/restaurant/RestaurantFilters.jsx";
import { RestaurantCardSkeleton } from "../components/ui/Skeleton.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import { restaurantService } from "../services/restaurantService.js";
import { filterRestaurants, searchRestaurants } from "../utils/filters.js";
import { SearchX } from "lucide-react";

const defaultFilters = {
  cuisine: "all",
  rating: "",
  priceLevel: "all",
  maxDeliveryTime: "",
  location: "all",
};

export default function RestaurantsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(defaultFilters);

  useEffect(() => {
    restaurantService.getAll().then(setRestaurants).finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let result = searchRestaurants(restaurants, query);
    result = filterRestaurants(result, filters);
    return result;
  }, [restaurants, query, filters]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="section-shell py-16 pt-32">
      <div className="mb-8">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-tomato">Discover</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">
          {query ? `Results for "${query}"` : "All restaurants"}
        </h1>
        <p className="mt-2 text-neutral-500">{filtered.length} places available</p>
      </div>

      <div className="mb-8 rounded-[2rem] bg-white p-6 shadow-sm">
        <RestaurantFilters filters={filters} onChange={handleFilterChange} />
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
          description="Try adjusting your filters or search term."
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
