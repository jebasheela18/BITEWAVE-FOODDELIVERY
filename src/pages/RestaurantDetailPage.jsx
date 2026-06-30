import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Clock, Heart, MapPin } from "lucide-react";
import MenuItemCard from "../components/restaurant/MenuItemCard.jsx";
import RestaurantCard from "../components/restaurant/RestaurantCard.jsx";
import LazyImage from "../components/ui/LazyImage.jsx";
import StarRating from "../components/ui/StarRating.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";
import { restaurantService } from "../services/restaurantService.js";
import { getRecommendations } from "../utils/filters.js";
import { formatDeliveryTime, formatPriceLevel } from "../utils/formatters.js";
import { useCartStore } from "../store/useCartStore.js";
import { useFavoritesStore } from "../store/useFavoritesStore.js";
import { usePreferencesStore } from "../store/usePreferencesStore.js";
import { useNotificationStore } from "../store/useNotificationStore.js";

export default function RestaurantDetailPage() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((s) => s.addItem);
  const toggleFavorite = useFavoritesStore((s) => s.toggle);
  const isFavorite = useFavoritesStore((s) => s.isFavorite(id));
  const addRecentlyViewed = usePreferencesStore((s) => s.addRecentlyViewed);
  const addToast = useNotificationStore((s) => s.addToast);

  useEffect(() => {
    Promise.all([restaurantService.getById(id), restaurantService.getAll()])
      .then(([detail, all]) => {
        setRestaurant(detail);
        setAllRestaurants(all);
        addRecentlyViewed(id);
      })
      .finally(() => setLoading(false));
  }, [id, addRecentlyViewed]);

  const handleAdd = (item) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
    });
    addToast(`${item.name} added to cart`);
  };

  if (loading) {
    return (
      <div className="section-shell py-16 pt-32">
        <Skeleton className="h-72 w-full" />
        <Skeleton className="mt-8 h-40 w-full" />
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="section-shell py-32 text-center">
        <h1 className="text-2xl font-black">Restaurant not found</h1>
        <Link to="/restaurants" className="mt-4 inline-block font-bold text-tomato">Browse restaurants</Link>
      </div>
    );
  }

  const recommendations = getRecommendations(allRestaurants, id);

  return (
    <div className="pb-16 pt-28">
      <div className="relative h-64 sm:h-80">
        <LazyImage src={restaurant.image} alt={restaurant.name} className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
        <div className="section-shell absolute bottom-6 left-0 right-0 text-white">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-white/70">{restaurant.cuisine.join(" · ")}</p>
              <h1 className="text-4xl font-black">{restaurant.name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm font-semibold">
                <StarRating rating={restaurant.rating} />
                <span className="inline-flex items-center gap-1"><Clock size={14} /> {formatDeliveryTime(restaurant.deliveryTimeMin, restaurant.deliveryTimeMax)}</span>
                <span className="inline-flex items-center gap-1"><MapPin size={14} /> {restaurant.location}</span>
                <span>{formatPriceLevel(restaurant.priceLevel)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                toggleFavorite(id);
                addToast(isFavorite ? "Removed from favorites" : "Saved to favorites");
              }}
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
              className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${isFavorite ? "bg-tomato text-white" : "bg-white text-tomato"}`}
            >
              <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>

      <div className="section-shell mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="text-neutral-600">{restaurant.description}</p>

          <h2 className="mt-10 text-2xl font-black">Menu</h2>
          <div className="mt-5 space-y-4">
            {restaurant.menu.map((item) => (
              <MenuItemCard key={item.id} item={item} onAdd={handleAdd} />
            ))}
          </div>

          <h2 className="mt-12 text-2xl font-black">Reviews</h2>
          <div className="mt-5 space-y-4">
            {restaurant.reviews.map((review) => (
              <article key={review.id} className="rounded-[1.5rem] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="font-black">{review.user}</p>
                  <StarRating rating={review.rating} size={14} />
                </div>
                <p className="mt-2 text-sm leading-6 text-neutral-600">{review.text}</p>
                <p className="mt-2 text-xs text-neutral-400">{review.date}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[2rem] bg-white p-6 shadow-sm">
            <h3 className="font-black">Quick info</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-neutral-500">Rating</dt><dd className="font-bold">{restaurant.rating} ({restaurant.reviewCount} reviews)</dd></div>
              <div className="flex justify-between"><dt className="text-neutral-500">Delivery</dt><dd className="font-bold">{formatDeliveryTime(restaurant.deliveryTimeMin, restaurant.deliveryTimeMax)}</dd></div>
              <div className="flex justify-between"><dt className="text-neutral-500">Area</dt><dd className="font-bold">{restaurant.location}</dd></div>
            </dl>
          </div>
        </aside>
      </div>

      {recommendations.length > 0 && (
        <div className="section-shell mt-16">
          <h2 className="text-2xl font-black">You may also like</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommendations.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
