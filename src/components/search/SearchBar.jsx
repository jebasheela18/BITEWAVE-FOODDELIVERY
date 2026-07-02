import { useState, useRef, useMemo } from "react";
import { Search, Utensils, ChefHat, MapPin, Grid3X3, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDebounce } from "../../hooks/useDebounce.js";
import { getSearchSuggestions } from "../../utils/filters.js";

const typeIcons = {
  restaurant: MapPin,
  cuisine: ChefHat,
  food: Utensils,
  category: Grid3X3,
};

const typeColors = {
  restaurant: "text-tomato",
  cuisine: "text-mint",
  food: "text-saffron",
  category: "text-berry",
};

const typeLabels = {
  restaurant: "Restaurant",
  cuisine: "Cuisine",
  food: "Dish",
  category: "Category",
};

export default function SearchBar({ restaurants, className = "" }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);
  const debouncedQuery = useDebounce(query, 250);
  const navigate = useNavigate();

  const suggestions = useMemo(
    () => getSearchSuggestions(restaurants ?? [], debouncedQuery),
    [restaurants, debouncedQuery]
  );

  // Group suggestions by their `group` label
  const grouped = useMemo(() =>
    suggestions.reduce((acc, s) => {
      if (!acc[s.group]) acc[s.group] = [];
      acc[s.group].push(s);
      return acc;
    }, {}),
    [suggestions]
  );
  const groupOrder = ["Restaurants", "Foods", "Cuisines", "Categories"];

  const handleSubmit = (e) => {
    e.preventDefault();
    const term = query.trim();
    if (!term) return;
    // Navigate to the foods page with global search so all result types show
    navigate(`/foods?q=${encodeURIComponent(term)}`);
    setOpen(false);
    setQuery("");
    inputRef.current?.blur();
  };

  const handleSelect = (suggestion) => {
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();

    switch (suggestion.type) {
      case "restaurant":
        // Go directly to restaurant detail page
        navigate(`/restaurants/${suggestion.id}`);
        break;
      case "food":
        // Go to foods page filtered by the food name so user sees it in context
        navigate(`/foods?q=${encodeURIComponent(suggestion.label)}`);
        break;
      case "cuisine":
        // Go to restaurants filtered by cuisine
        navigate(`/restaurants?cuisine=${encodeURIComponent(suggestion.label)}`);
        break;
      case "category":
        // Go to foods page filtered by category
        navigate(`/foods?category=${encodeURIComponent(suggestion.label)}`);
        break;
      default:
        navigate(`/foods?q=${encodeURIComponent(suggestion.label)}`);
    }
  };

  const hasSuggestions = Object.keys(grouped).length > 0;
  const queryTrimmed = query.trim();

  return (
    <div className={`relative ${className}`}>
      <form onSubmit={handleSubmit}>
        <label className="glass flex h-12 items-center gap-3 rounded-full border border-neutral-200 px-4 shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
          <Search size={18} className="shrink-0 text-neutral-500" aria-hidden="true" />
          <input
            ref={inputRef}
            id="global-search-input"
            className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-neutral-400 dark:text-white"
            placeholder="Search restaurants, dishes, cuisines..."
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 200)}
            aria-label="Search restaurants, dishes, and cuisines"
            aria-expanded={open && hasSuggestions}
            aria-controls="search-suggestions"
            autoComplete="off"
          />
        </label>
      </form>

      {open && (hasSuggestions || queryTrimmed.length >= 2) && (
        <div
          id="search-suggestions"
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[460px] overflow-y-auto overscroll-contain rounded-2xl border border-neutral-100 bg-white shadow-2xl dark:border-neutral-700 dark:bg-neutral-900"
        >
          {hasSuggestions ? (
            <>
              {groupOrder.filter((g) => grouped[g]).map((group) => (
                <div key={group}>
                  {/* Group header */}
                  <p className="sticky top-0 bg-neutral-50 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-neutral-400 dark:bg-neutral-800 dark:text-neutral-500">
                    {group}
                  </p>
                  {grouped[group].map((s) => {
                    const Icon = typeIcons[s.type] ?? Utensils;
                    return (
                      <button
                        key={`${s.type}-${s.id}`}
                        type="button"
                        role="option"
                        className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-neutral-50 dark:hover:bg-neutral-800"
                        onMouseDown={() => handleSelect(s)}
                      >
                        <span className={`shrink-0 ${typeColors[s.type] ?? "text-neutral-400"}`}>
                          <Icon size={16} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold dark:text-white">{s.label}</p>
                          <p className="truncate text-xs text-neutral-400">{s.sublabel}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-bold text-neutral-400 dark:bg-neutral-800 dark:text-neutral-500">
                          {typeLabels[s.type]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}

              {/* "See all results" footer */}
              {queryTrimmed && (
                <button
                  type="button"
                  onMouseDown={() => {
                    setOpen(false);
                    setQuery("");
                    navigate(`/foods?q=${encodeURIComponent(queryTrimmed)}`);
                  }}
                  className="flex w-full items-center justify-between border-t border-neutral-100 px-4 py-3 text-sm font-bold text-tomato transition hover:bg-tomato/5 dark:border-neutral-700"
                >
                  <span>See all results for "{queryTrimmed}"</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </>
          ) : (
            queryTrimmed.length >= 2 && (
              <div className="px-4 py-6 text-center">
                <p className="text-sm font-semibold text-neutral-500">
                  No results for "{queryTrimmed}"
                </p>
                <p className="mt-1 text-xs text-neutral-400">
                  Try searching for a restaurant, dish, or cuisine
                </p>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
