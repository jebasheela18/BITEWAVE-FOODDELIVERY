import { useEffect, useState } from "react";
import { ArrowRight, Search, UtensilsCrossed } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Skeleton from "../components/ui/Skeleton.jsx";
import { restaurantService } from "../services/restaurantService.js";

const gradients = [
  "from-[#FF6B35] to-[#FF3B30]",
  "from-[#FFC107] to-[#FF6B35]",
  "from-[#22C55E] to-[#06B6D4]",
  "from-[#9B2CFF] to-[#FF3B30]",
  "from-[#0EA5E9] to-[#6366F1]",
  "from-[#F43F5E] to-[#EC4899]",
  "from-[#10B981] to-[#059669]",
  "from-[#F59E0B] to-[#EF4444]",
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    restaurantService
      .getAll()
      .then((restaurants) => {
        // Gather all unique categories dynamically from available dishes
        const set = new Set();
        restaurants.forEach((r) => {
          (r.menu ?? []).forEach((item) => {
            if (item.category) {
              set.add(item.category.trim());
            }
          });
        });

        // Fallback to defaults if no dishes exist (should not happen)
        if (set.size === 0) {
          setCategories([
            "Pizza",
            "Starters",
            "Pasta",
            "Desserts",
            "Bowls",
            "Salads",
            "Drinks",
            "Sushi",
            "Ramen",
            "Curries",
            "Sides",
            "Tacos",
            "Burgers",
          ]);
        } else {
          // Sort categories alphabetically
          setCategories(Array.from(set).sort());
        }
      })
      .catch((err) => {
        console.error("Failed to load categories dynamically:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/foods?category=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Filter categories by search query for live filtering
  const displayedCategories = searchQuery.trim()
    ? categories.filter((c) =>
        c.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : categories;

  return (
    <div className="section-shell animate-page-in py-16 pt-32">
      {/* Hero banner */}
      <div className="rounded-[2.5rem] bg-gradient-to-br from-orange-500 via-red-500 to-yellow-400 p-8 text-white shadow-soft sm:p-12">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-white/80">Cuisine directory</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">
          Every craving has a colorful lane.
        </h1>
        <form onSubmit={handleSearch} className="mt-7">
          <label className="flex max-w-xl items-center gap-3 rounded-full bg-white/20 px-5 py-4 backdrop-blur-xl cursor-text">
            <Search size={20} />
            <input
              id="categories-search-input"
              className="w-full bg-transparent text-sm font-bold text-white outline-none placeholder:text-white/70"
              placeholder="Search starters, mains, desserts, pizza..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search food categories"
            />
          </label>
        </form>
      </div>

      {/* Category count */}
      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm font-semibold text-neutral-500">
          {loading ? "Loading categories…" : `${displayedCategories.length} categor${displayedCategories.length !== 1 ? "ies" : "y"} available`}
        </p>
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="text-sm font-bold text-tomato hover:underline"
          >
            Clear search
          </button>
        )}
      </div>

      {/* Category grid */}
      {loading ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-[2rem] bg-white p-5 shadow-sm dark:bg-neutral-900">
              <Skeleton className="h-32 w-full rounded-[1.5rem]" />
              <Skeleton className="mt-5 h-6 w-3/4" />
              <Skeleton className="mt-2 h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : displayedCategories.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {displayedCategories.map((category, index) => (
            <Link
              key={category}
              id={`category-card-${category.toLowerCase().replace(/\s+/g, "-")}`}
              to={`/foods?category=${encodeURIComponent(category)}`}
              className="group overflow-hidden rounded-[2rem] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:bg-neutral-900 hover-card-trigger"
            >
              <div
                className={`h-32 rounded-[1.5rem] bg-gradient-to-br ${
                  gradients[index % gradients.length]
                } flex items-end p-4 text-white`}
              >
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-black uppercase tracking-wide backdrop-blur-sm">
                  View foods
                </span>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black dark:text-white">{category}</h2>
                  <p className="mt-1 text-sm font-semibold text-neutral-500">Curated dishes near you</p>
                </div>
                <ArrowRight className="text-tomato transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center justify-center rounded-[2rem] border border-dashed border-neutral-200 bg-white/60 px-6 py-16 text-center dark:bg-neutral-900/40">
          <UtensilsCrossed size={32} className="mb-4 text-neutral-300" />
          <h3 className="text-xl font-black">No categories found</h3>
          <p className="mt-2 text-sm text-neutral-500">
            Try a different search like "Mains", "Starters", or "Desserts"
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-tomato px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5"
          >
            Show all categories
          </button>
        </div>
      )}
    </div>
  );
}
