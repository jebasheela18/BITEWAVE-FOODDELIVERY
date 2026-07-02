/**
 * RestaurantFilters — accepts optional `cuisines` and `locations` props
 * to override the hardcoded constants with dynamic values from Supabase data.
 */
import { CUISINES, LOCATIONS, PRICE_LEVELS } from "../../utils/constants.js";

export default function RestaurantFilters({ filters, onChange, cuisines, locations }) {
  // Use dynamic props if provided, fall back to hardcoded constants
  const cuisineList = cuisines && cuisines.length > 0 ? cuisines : CUISINES;
  const locationList = locations && locations.length > 0 ? locations : LOCATIONS;

  const selectClass =
    "h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm font-semibold outline-none focus:border-tomato focus:ring-2 focus:ring-tomato/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white";

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <div>
        <label htmlFor="filter-cuisine" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-neutral-500">
          Cuisine
        </label>
        <select
          id="filter-cuisine"
          value={filters.cuisine}
          onChange={(e) => onChange("cuisine", e.target.value)}
          className={selectClass}
        >
          <option value="all">All cuisines</option>
          {cuisineList.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-rating" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-neutral-500">
          Min rating
        </label>
        <select
          id="filter-rating"
          value={filters.rating}
          onChange={(e) => onChange("rating", e.target.value)}
          className={selectClass}
        >
          <option value="">Any</option>
          <option value="4.5">4.5+</option>
          <option value="4.7">4.7+</option>
          <option value="4.8">4.8+</option>
        </select>
      </div>

      <div>
        <label htmlFor="filter-price" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-neutral-500">
          Price
        </label>
        <select
          id="filter-price"
          value={filters.priceLevel}
          onChange={(e) => onChange("priceLevel", e.target.value)}
          className={selectClass}
        >
          <option value="all">Any</option>
          {PRICE_LEVELS.map((p) => (
            <option key={p.value} value={p.value}>{p.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-time" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-neutral-500">
          Delivery time
        </label>
        <select
          id="filter-time"
          value={filters.maxDeliveryTime}
          onChange={(e) => onChange("maxDeliveryTime", e.target.value)}
          className={selectClass}
        >
          <option value="">Any</option>
          <option value="20">Under 20 min</option>
          <option value="25">Under 25 min</option>
          <option value="30">Under 30 min</option>
          <option value="35">Under 35 min</option>
        </select>
      </div>

      <div>
        <label htmlFor="filter-location" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-neutral-500">
          Location
        </label>
        <select
          id="filter-location"
          value={filters.location}
          onChange={(e) => onChange("location", e.target.value)}
          className={selectClass}
        >
          <option value="all">All areas</option>
          {locationList.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
