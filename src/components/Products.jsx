import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import RestaurantCard from "./restaurant/RestaurantCard.jsx";
import { RestaurantCardSkeleton } from "./ui/Skeleton.jsx";
import { restaurantService } from "../services/restaurantService.js";

export default function Products() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    restaurantService.getAll().then((data) => {
      setRestaurants(data.slice(0, 3));
      setLoading(false);
    });
  }, []);

  return (
    <section id="restaurants" className="py-16">
      <div className="section-shell">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-tomato">Featured restaurants</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-5xl">
              Premium places ready for tonight
            </h2>
          </div>
          <Link
            to="/restaurants"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm font-extrabold shadow-sm transition hover:-translate-y-0.5"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-6 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <RestaurantCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
