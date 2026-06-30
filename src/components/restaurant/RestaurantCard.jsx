import { memo } from "react";
import { Link } from "react-router-dom";
import { Clock, Heart } from "lucide-react";
import LazyImage from "../ui/LazyImage.jsx";
import StarRating from "../ui/StarRating.jsx";
import { formatDeliveryTime, formatPriceLevel } from "../../utils/formatters.js";
import { useFavoritesStore } from "../../store/useFavoritesStore.js";
import { useNotificationStore } from "../../store/useNotificationStore.js";

function RestaurantCard({ restaurant }) {
  const toggleFavorite = useFavoritesStore((s) => s.toggle);
  const isFavorite = useFavoritesStore((s) => s.isFavorite(restaurant.id));
  const addToast = useNotificationStore((s) => s.addToast);

  const handleFavorite = (e) => {
    e.preventDefault();
    toggleFavorite(restaurant.id);
    addToast(isFavorite ? "Removed from favorites" : "Added to favorites");
  };

  return (
    <Link
      to={`/restaurants/${restaurant.id}`}
      className="group overflow-hidden rounded-[2rem] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative h-56 sm:h-64">
        <LazyImage src={restaurant.image} alt={restaurant.name} className="h-full w-full" />
        {restaurant.badge && (
          <div className={`absolute left-4 top-4 rounded-full bg-gradient-to-r ${restaurant.accent} px-4 py-2 text-sm font-black text-white shadow-soft`}>
            {restaurant.badge}
          </div>
        )}
        <button
          type="button"
          onClick={handleFavorite}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          className={`absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full shadow-sm transition ${
            isFavorite ? "bg-tomato text-white" : "bg-white text-tomato hover:scale-105"
          }`}
        >
          <Heart size={19} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-black group-hover:text-tomato">{restaurant.name}</h3>
            <p className="mt-1 text-sm font-semibold text-neutral-500">{restaurant.cuisine.join(", ")}</p>
          </div>
          <StarRating rating={restaurant.rating} />
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
          <span className="inline-flex items-center gap-2 text-sm font-extrabold text-neutral-600">
            <Clock size={16} aria-hidden="true" />
            {formatDeliveryTime(restaurant.deliveryTimeMin, restaurant.deliveryTimeMax)}
          </span>
          <span className="text-sm font-black text-ink">{formatPriceLevel(restaurant.priceLevel)}</span>
        </div>
      </div>
    </Link>
  );
}

export default memo(RestaurantCard);
