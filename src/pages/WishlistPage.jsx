import { Heart } from "lucide-react";
import EmptyState from "../components/ui/EmptyState.jsx";
import RestaurantCard from "../components/restaurant/RestaurantCard.jsx";
import { mockRestaurants } from "../data/mockData.js";
import { useFavoritesStore } from "../store/useFavoritesStore.js";

export default function WishlistPage() {
  const ids = useFavoritesStore((s) => s.ids);
  const restaurants = mockRestaurants.filter((restaurant) => ids.includes(restaurant.id));

  return (
    <div className="section-shell animate-page-in py-16 pt-32">
      <p className="text-sm font-black uppercase tracking-[0.22em] text-tomato">Saved places</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl dark:text-white">Wishlist</h1>
      {restaurants.length ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <EmptyState icon={Heart} title="Your wishlist is empty" description="Tap the heart on any restaurant to save it here." />
        </div>
      )}
    </div>
  );
}
