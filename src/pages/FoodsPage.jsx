import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowUpDown,
  ChefHat,
  Filter,
  Leaf,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import LazyImage from "../components/ui/LazyImage.jsx";
import StarRating from "../components/ui/StarRating.jsx";
import Badge from "../components/ui/Badge.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";
import { restaurantService } from "../services/restaurantService.js";
import { formatCurrency } from "../utils/formatters.js";
import { useCartStore } from "../store/useCartStore.js";
import { useNotificationStore } from "../store/useNotificationStore.js";

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Flatten all menu items across all restaurants with restaurant context attached */
function buildAllFoods(restaurants) {
  return restaurants.flatMap((restaurant) => {
    const cuisines = Array.isArray(restaurant.cuisine)
      ? restaurant.cuisine
      : (restaurant.cuisine || "").split(",").map((c) => c.trim());

    return (restaurant.menu ?? []).map((item) => ({
      ...item,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      restaurantRating: restaurant.rating,
      restaurantImage: restaurant.image,
      cuisine: cuisines,
      // Heuristic veg detection — override with a real DB column when available
      isVeg: /vegan|vegetarian|salad|bowl|juice|green|harvest|edamame|horchata/i.test(
        `${item.name} ${item.description ?? ""} ${item.category ?? ""}`
      ),
    }));
  });
}

const SORT_OPTIONS = [
  { value: "popular", label: "Most popular" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "name", label: "Name A–Z" },
  { value: "rating", label: "Top rated" },
];

function sortFoods(foods, sort) {
  const arr = [...foods];
  switch (sort) {
    case "price_asc":
      return arr.sort((a, b) => a.price - b.price);
    case "price_desc":
      return arr.sort((a, b) => b.price - a.price);
    case "name":
      return arr.sort((a, b) => a.name.localeCompare(b.name));
    case "rating":
      return arr.sort((a, b) => (b.restaurantRating ?? 0) - (a.restaurantRating ?? 0));
    case "popular":
    default:
      return arr.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
  }
}

// ─── Food Card ────────────────────────────────────────────────────────────────

function FoodCard({ food, onAdd }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:bg-neutral-900">
      <Link to={`/restaurants/${food.restaurantId}`} className="block">
        <div className="relative h-48 overflow-hidden">
          <LazyImage
            src={food.image}
            alt={food.name}
            className="h-full w-full transition duration-500 group-hover:scale-105"
          />
          {/* Veg / Non-veg badge */}
          <span
            className={`absolute left-3 top-3 inline-flex h-6 w-6 items-center justify-center rounded-full border-2 ${
              food.isVeg
                ? "border-green-600 bg-white"
                : "border-red-600 bg-white"
            }`}
            title={food.isVeg ? "Vegetarian" : "Non-vegetarian"}
          >
            <span
              className={`h-3 w-3 rounded-full ${food.isVeg ? "bg-green-600" : "bg-red-600"}`}
            />
          </span>
          {food.isPopular && (
            <Badge variant="tomato" className="absolute right-3 top-3">
              🔥 Popular
            </Badge>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link to={`/restaurants/${food.restaurantId}`}>
          <h3 className="font-black text-ink transition group-hover:text-tomato dark:text-white">
            {food.name}
          </h3>
        </Link>
        <p className="mt-0.5 text-xs font-semibold text-neutral-500">{food.category}</p>

        {/* Restaurant + Rating row */}
        <div className="mt-2 flex items-center justify-between gap-2">
          <Link
            to={`/restaurants/${food.restaurantId}`}
            className="truncate text-xs font-bold text-tomato hover:underline"
          >
            {food.restaurantName}
          </Link>
          <div className="flex shrink-0 items-center gap-1">
            <StarRating rating={food.restaurantRating ?? 0} size={12} />
          </div>
        </div>

        {/* Cuisine tags */}
        {food.cuisine.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {food.cuisine.slice(0, 2).map((c) => (
              <span
                key={c}
                className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-bold text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400"
              >
                {c}
              </span>
            ))}
          </div>
        )}

        {/* Price + Add button */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-black text-ink dark:text-white">
            {formatCurrency(food.price)}
          </span>
          <button
            type="button"
            id={`add-to-cart-${food.id}`}
            onClick={() => onAdd(food)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-tomato px-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:shadow-md"
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  );
}

function FoodCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm dark:bg-neutral-900">
      <Skeleton className="h-48 w-full rounded-none" />
      <div className="space-y-3 p-4">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-8 w-full" />
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function FoodsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read all filter state from URL so links from other pages work immediately
  const urlCategory = searchParams.get("category") || "";
  const urlCuisine = searchParams.get("cuisine") || "";
  const urlQuery = searchParams.get("q") || "";

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [localSearch, setLocalSearch] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [selectedCuisine, setSelectedCuisine] = useState(urlCuisine);
  const [vegOnly, setVegOnly] = useState(false);
  const [sort, setSort] = useState("popular");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const addToast = useNotificationStore((s) => s.addToast);

  // Sync filter state from URL when URL params change (back/forward navigation, external links)
  useEffect(() => {
    setSelectedCategory(urlCategory);
    setSelectedCuisine(urlCuisine);
    if (urlQuery) setLocalSearch(urlQuery);
  }, [urlCategory, urlCuisine, urlQuery]);

  useEffect(() => {
    restaurantService
      .getAll()
      .then(setRestaurants)
      .finally(() => setLoading(false));
  }, []);

  const allFoods = useMemo(() => buildAllFoods(restaurants), [restaurants]);

  // Unique categories derived from data
  const allCategories = useMemo(() => {
    const set = new Set(allFoods.map((f) => f.category).filter(Boolean));
    return Array.from(set).sort();
  }, [allFoods]);

  // Unique cuisines derived from data
  const allCuisines = useMemo(() => {
    const set = new Set();
    allFoods.forEach((f) => {
      const cuisines = Array.isArray(f.cuisine) ? f.cuisine : [f.cuisine || ""];
      cuisines.forEach((c) => c && set.add(c));
    });
    return Array.from(set).sort();
  }, [allFoods]);

  const filtered = useMemo(() => {
    let result = allFoods;
    const term = localSearch.trim().toLowerCase();

    if (term) {
      result = result.filter(
        (f) =>
          f.name.toLowerCase().includes(term) ||
          (f.category || "").toLowerCase().includes(term) ||
          (f.description || "").toLowerCase().includes(term) ||
          f.restaurantName.toLowerCase().includes(term) ||
          f.cuisine.some((c) => c.toLowerCase().includes(term))
      );
    }

    if (selectedCategory) {
      result = result.filter(
        (f) => (f.category || "").toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (selectedCuisine) {
      result = result.filter((f) =>
        f.cuisine.some((c) => c.toLowerCase() === selectedCuisine.toLowerCase())
      );
    }

    if (vegOnly) {
      result = result.filter((f) => f.isVeg);
    }

    return sortFoods(result, sort);
  }, [allFoods, localSearch, selectedCategory, selectedCuisine, vegOnly, sort]);

  const handleAdd = (food) => {
    addItem({
      id: food.id,
      name: food.name,
      price: food.price,
      image: food.image,
      restaurantId: food.restaurantId,
      restaurantName: food.restaurantName,
    });
    addToast(`${food.name} added to cart 🛒`);
  };

  const updateParams = (updates) => {
    const next = {};
    if (updates.category !== undefined ? updates.category : selectedCategory)
      next.category = updates.category !== undefined ? updates.category : selectedCategory;
    if (updates.cuisine !== undefined ? updates.cuisine : selectedCuisine)
      next.cuisine = updates.cuisine !== undefined ? updates.cuisine : selectedCuisine;
    if (updates.q !== undefined ? updates.q : localSearch)
      next.q = updates.q !== undefined ? updates.q : localSearch;
    setSearchParams(next);
  };

  const clearCategory = () => {
    setSelectedCategory("");
    updateParams({ category: "" });
  };

  const clearCuisine = () => {
    setSelectedCuisine("");
    updateParams({ cuisine: "" });
  };

  const clearAll = () => {
    setSelectedCategory("");
    setSelectedCuisine("");
    setLocalSearch("");
    setVegOnly(false);
    setSort("popular");
    setSearchParams({});
  };

  const hasActiveFilters = selectedCategory || selectedCuisine || vegOnly || localSearch;

  // Page title
  let pageTitle = "All Foods";
  if (selectedCategory && selectedCuisine)
    pageTitle = `${selectedCuisine} ${selectedCategory} dishes`;
  else if (selectedCategory) pageTitle = `${selectedCategory} dishes`;
  else if (selectedCuisine) pageTitle = `${selectedCuisine} foods`;
  else if (localSearch) pageTitle = `Results for "${localSearch}"`;

  return (
    <div className="section-shell py-16 pt-32">
      {/* ── Header ── */}
      <div className="mb-8">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-tomato">Browse</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">{pageTitle}</h1>
        <p className="mt-2 text-neutral-500">
          {loading
            ? "Loading…"
            : `${filtered.length} dish${filtered.length !== 1 ? "es" : ""} available`}
        </p>
      </div>

      {/* ── Search + Controls bar ── */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* Local search */}
        <label className="flex flex-1 items-center gap-3 rounded-full border border-neutral-200 bg-white px-4 py-3 shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
          <Search size={18} className="shrink-0 text-neutral-400" />
          <input
            id="foods-search-input"
            className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-neutral-400 dark:text-white"
            placeholder="Search dishes, ingredients, cuisines…"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            aria-label="Search foods"
          />
          {localSearch && (
            <button type="button" onClick={() => setLocalSearch("")} aria-label="Clear search">
              <X size={16} className="text-neutral-400" />
            </button>
          )}
        </label>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <ArrowUpDown size={16} className="shrink-0 text-neutral-400" />
          <select
            id="foods-sort-select"
            className="h-11 rounded-xl border border-neutral-200 bg-white px-3 text-sm font-semibold outline-none focus:border-tomato dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort foods"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Filters toggle (mobile) */}
        <button
          type="button"
          id="foods-filter-toggle"
          onClick={() => setFiltersOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-sm font-bold sm:hidden"
        >
          <SlidersHorizontal size={16} />
          Filters
          {hasActiveFilters && (
            <span className="grid h-5 w-5 place-items-center rounded-full bg-tomato text-[10px] font-black text-white">
              !
            </span>
          )}
        </button>
      </div>

      <div className="flex gap-6">
        {/* ── Sidebar filters (desktop) ── */}
        <aside className="hidden w-56 shrink-0 space-y-4 sm:block">
          {/* Clear all filters */}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-tomato/30 bg-tomato/5 px-3 py-2 text-sm font-bold text-tomato transition hover:bg-tomato/10"
            >
              <X size={14} /> Clear all filters
            </button>
          )}

          {/* Veg toggle */}
          <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-neutral-900">
            <p className="mb-3 text-xs font-black uppercase tracking-wide text-neutral-500">Diet</p>
            <label className="flex cursor-pointer items-center gap-3">
              <div
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  vegOnly ? "bg-green-500" : "bg-neutral-200 dark:bg-neutral-700"
                }`}
                onClick={() => setVegOnly((v) => !v)}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                    vegOnly ? "translate-x-5" : "translate-x-0.5"
                  }`}
                />
              </div>
              <span className="flex items-center gap-1.5 text-sm font-bold">
                <Leaf size={14} className="text-green-500" />
                Veg only
              </span>
            </label>
          </div>

          {/* Cuisine filter */}
          {allCuisines.length > 0 && (
            <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-neutral-900">
              <p className="mb-3 text-xs font-black uppercase tracking-wide text-neutral-500">
                Cuisine
              </p>
              <div className="flex flex-col gap-1.5 max-h-52 overflow-y-auto">
                <button
                  type="button"
                  onClick={clearCuisine}
                  className={`rounded-xl px-3 py-2 text-left text-sm font-bold transition ${
                    !selectedCuisine
                      ? "bg-mint text-white"
                      : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                  }`}
                >
                  All cuisines
                </button>
                {allCuisines.map((cui) => (
                  <button
                    key={cui}
                    type="button"
                    onClick={() => {
                      setSelectedCuisine(cui);
                      updateParams({ cuisine: cui });
                    }}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-bold transition ${
                      selectedCuisine.toLowerCase() === cui.toLowerCase()
                        ? "bg-mint text-white"
                        : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                    }`}
                  >
                    <ChefHat size={13} className="shrink-0" />
                    {cui}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Category filter */}
          <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-neutral-900">
            <p className="mb-3 text-xs font-black uppercase tracking-wide text-neutral-500">
              Category
            </p>
            <div className="flex flex-col gap-1.5 max-h-72 overflow-y-auto">
              <button
                type="button"
                onClick={clearCategory}
                className={`rounded-xl px-3 py-2 text-left text-sm font-bold transition ${
                  !selectedCategory
                    ? "bg-tomato text-white"
                    : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                }`}
              >
                All categories
              </button>
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    updateParams({ category: cat });
                  }}
                  className={`rounded-xl px-3 py-2 text-left text-sm font-bold transition ${
                    selectedCategory.toLowerCase() === cat.toLowerCase()
                      ? "bg-tomato text-white"
                      : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* ── Mobile filter drawer ── */}
        {filtersOpen && (
          <div className="fixed inset-0 z-50 flex sm:hidden">
            <div className="flex-1 bg-black/40" onClick={() => setFiltersOpen(false)} />
            <div className="w-72 overflow-y-auto bg-white p-6 dark:bg-neutral-900">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-black">Filters</p>
                <button type="button" onClick={() => setFiltersOpen(false)}>
                  <X size={20} />
                </button>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => { clearAll(); setFiltersOpen(false); }}
                  className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl border border-tomato/30 bg-tomato/5 px-3 py-2 text-sm font-bold text-tomato"
                >
                  <X size={14} /> Clear all filters
                </button>
              )}

              {/* Veg toggle */}
              <label className="mb-6 flex cursor-pointer items-center gap-3">
                <div
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    vegOnly ? "bg-green-500" : "bg-neutral-200"
                  }`}
                  onClick={() => setVegOnly((v) => !v)}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      vegOnly ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </div>
                <span className="flex items-center gap-1.5 text-sm font-bold">
                  <Leaf size={14} className="text-green-500" /> Veg only
                </span>
              </label>

              {/* Mobile cuisine filter */}
              {allCuisines.length > 0 && (
                <>
                  <p className="mb-3 text-xs font-black uppercase tracking-wide text-neutral-500">
                    Cuisine
                  </p>
                  <div className="mb-6 flex flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() => { clearCuisine(); setFiltersOpen(false); }}
                      className={`rounded-xl px-3 py-2 text-left text-sm font-bold ${
                        !selectedCuisine ? "bg-mint text-white" : "hover:bg-neutral-100"
                      }`}
                    >
                      All cuisines
                    </button>
                    {allCuisines.map((cui) => (
                      <button
                        key={cui}
                        type="button"
                        onClick={() => {
                          setSelectedCuisine(cui);
                          updateParams({ cuisine: cui });
                          setFiltersOpen(false);
                        }}
                        className={`rounded-xl px-3 py-2 text-left text-sm font-bold ${
                          selectedCuisine.toLowerCase() === cui.toLowerCase()
                            ? "bg-mint text-white"
                            : "hover:bg-neutral-100"
                        }`}
                      >
                        {cui}
                      </button>
                    ))}
                  </div>
                </>
              )}

              <p className="mb-3 text-xs font-black uppercase tracking-wide text-neutral-500">
                Category
              </p>
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => { clearCategory(); setFiltersOpen(false); }}
                  className={`rounded-xl px-3 py-2 text-left text-sm font-bold ${
                    !selectedCategory ? "bg-tomato text-white" : "hover:bg-neutral-100"
                  }`}
                >
                  All categories
                </button>
                {allCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      updateParams({ category: cat });
                      setFiltersOpen(false);
                    }}
                    className={`rounded-xl px-3 py-2 text-left text-sm font-bold ${
                      selectedCategory.toLowerCase() === cat.toLowerCase()
                        ? "bg-tomato text-white"
                        : "hover:bg-neutral-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Main grid ── */}
        <div className="flex-1 min-w-0">
          {/* Active filter chips */}
          {(selectedCategory || selectedCuisine || vegOnly) && (
            <div className="mb-4 flex flex-wrap gap-2">
              {selectedCategory && (
                <span className="inline-flex items-center gap-2 rounded-full bg-tomato/10 px-3 py-1.5 text-sm font-bold text-tomato">
                  <Filter size={13} />
                  {selectedCategory}
                  <button
                    type="button"
                    onClick={clearCategory}
                    aria-label="Clear category filter"
                    className="transition hover:text-tomato/60"
                  >
                    <X size={13} />
                  </button>
                </span>
              )}
              {selectedCuisine && (
                <span className="inline-flex items-center gap-2 rounded-full bg-mint/10 px-3 py-1.5 text-sm font-bold text-mint">
                  <ChefHat size={13} />
                  {selectedCuisine}
                  <button
                    type="button"
                    onClick={clearCuisine}
                    aria-label="Clear cuisine filter"
                    className="transition hover:text-mint/60"
                  >
                    <X size={13} />
                  </button>
                </span>
              )}
              {vegOnly && (
                <span className="inline-flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-1.5 text-sm font-bold text-green-600">
                  <Leaf size={13} />
                  Veg only
                  <button
                    type="button"
                    onClick={() => setVegOnly(false)}
                    aria-label="Clear veg filter"
                    className="transition hover:text-green-600/60"
                  >
                    <X size={13} />
                  </button>
                </span>
              )}
            </div>
          )}

          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <FoodCardSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No dishes found"
              description={
                selectedCategory
                  ? `No "${selectedCategory}" dishes available yet. Try a different category or clear filters.`
                  : localSearch
                  ? `No dishes matching "${localSearch}". Try a different search.`
                  : "Try adjusting your search or filters."
              }
            >
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-tomato px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5"
                >
                  Clear all filters
                </button>
              )}
            </EmptyState>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((food) => (
                <FoodCard key={`${food.restaurantId}-${food.id}`} food={food} onAdd={handleAdd} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
