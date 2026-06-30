import { useState } from "react";
import { Search, Utensils, ChefHat, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDebounce } from "../../hooks/useDebounce.js";
import { getSearchSuggestions } from "../../utils/filters.js";

const typeIcons = { restaurant: MapPin, cuisine: ChefHat, dish: Utensils };

export default function SearchBar({ restaurants, className = "" }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const debouncedQuery = useDebounce(query, 250);
  const navigate = useNavigate();

  const suggestions = getSearchSuggestions(restaurants, debouncedQuery);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/restaurants?q=${encodeURIComponent(query.trim())}`);
      setOpen(false);
    }
  };

  const handleSelect = (suggestion) => {
    if (suggestion.type === "restaurant" || suggestion.type === "dish") {
      navigate(`/restaurants/${suggestion.restaurantId ?? suggestion.id}`);
    } else {
      navigate(`/restaurants?q=${encodeURIComponent(suggestion.label)}`);
    }
    setQuery("");
    setOpen(false);
  };

  return (
    <div className={`relative ${className}`}>
      <form onSubmit={handleSubmit}>
        <label className="glass flex h-12 items-center gap-3 rounded-full border border-neutral-200 px-4 shadow-sm">
          <Search size={18} className="shrink-0 text-neutral-500" aria-hidden="true" />
          <input
            className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-neutral-400"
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
            aria-expanded={open && suggestions.length > 0}
            aria-controls="search-suggestions"
          />
        </label>
      </form>

      {open && suggestions.length > 0 && (
        <ul
          id="search-suggestions"
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-soft"
        >
          {suggestions.map((s) => {
            const Icon = typeIcons[s.type];
            return (
              <li key={`${s.type}-${s.id}`} role="option">
                <button
                  type="button"
                  className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-neutral-50"
                  onMouseDown={() => handleSelect(s)}
                >
                  <Icon size={16} className="text-tomato" />
                  <div>
                    <p className="text-sm font-bold">{s.label}</p>
                    <p className="text-xs text-neutral-400">{s.sublabel}</p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
