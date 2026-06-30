import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Heart, MapPin, Package, Star } from "lucide-react";
import RestaurantCard from "../components/restaurant/RestaurantCard.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import { useAuthStore } from "../store/useAuthStore.js";
import { useFavoritesStore } from "../store/useFavoritesStore.js";
import { usePreferencesStore } from "../store/usePreferencesStore.js";
import { orderService } from "../services/orderService.js";
import { restaurantService } from "../services/restaurantService.js";
import { formatCurrency, formatDate } from "../utils/formatters.js";

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const favoriteIds = useFavoritesStore((s) => s.ids);
  const recentlyViewed = usePreferencesStore((s) => s.recentlyViewed);
  const [orders, setOrders] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [tab, setTab] = useState("orders");

  useEffect(() => {
    if (!user) return;
    orderService.getOrders(user.id).then(setOrders);
    restaurantService.getAll().then((all) => {
      setFavorites(all.filter((r) => favoriteIds.includes(r.id)));
    });
  }, [user, favoriteIds]);

  if (!user) return <Navigate to="/login" state={{ from: { pathname: "/profile" } }} replace />;

  const tabs = [
    { key: "orders", label: "Orders", icon: Package },
    { key: "favorites", label: "Favorites", icon: Heart },
    { key: "addresses", label: "Addresses", icon: MapPin },
    { key: "reviews", label: "Reviews", icon: Star },
  ];

  return (
    <div className="section-shell py-16 pt-32">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-black">{user.name}</h1>
          <p className="mt-1 text-neutral-500">{user.email}</p>
        </div>
        {user.role === "admin" && (
          <Link to="/admin" className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-bold text-white">
            Admin panel
          </Link>
        )}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${
              tab === key ? "bg-tomato text-white" : "bg-white text-neutral-600 shadow-sm"
            }`}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "orders" && (
          orders.length ? (
            <div className="space-y-4">
              {orders.map((order) => (
                <article key={order.id} className="rounded-[1.5rem] bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-black">{order.restaurantName}</p>
                      <p className="text-sm text-neutral-500">{formatDate(order.createdAt)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-tomato">{formatCurrency(order.totals.total)}</p>
                      <Link to={`/orders/${order.id}/track`} className="text-sm font-bold text-tomato hover:underline">
                        Track order
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState icon={Package} title="No orders yet" description="Your order history will appear here." action={<Link to="/restaurants" className="font-bold text-tomato">Browse restaurants</Link>} />
          )
        )}

        {tab === "favorites" && (
          favorites.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {favorites.map((r) => <RestaurantCard key={r.id} restaurant={r} />)}
            </div>
          ) : (
            <EmptyState icon={Heart} title="No favorites" description="Save restaurants you love for quick access." />
          )
        )}

        {tab === "addresses" && (
          user.addresses?.length ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {user.addresses.map((addr) => (
                <article key={addr.id} className="rounded-[1.5rem] bg-white p-5 shadow-sm">
                  <p className="font-black">{addr.label} {addr.isDefault && <span className="text-xs text-tomato">(Default)</span>}</p>
                  <p className="mt-1 text-sm text-neutral-500">{addr.street}</p>
                  <p className="text-sm text-neutral-500">{addr.city}, {addr.zip}</p>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState icon={MapPin} title="No addresses" description="Add a delivery address during checkout." />
          )
        )}

        {tab === "reviews" && (
          <EmptyState icon={Star} title="Your reviews" description="Reviews you leave on restaurants will appear here." />
        )}
      </div>

      {recentlyViewed.length > 0 && tab === "orders" && (
        <div className="mt-12">
          <h2 className="text-xl font-black">Recently viewed</h2>
          <p className="mt-1 text-sm text-neutral-500">Based on your browsing history</p>
        </div>
      )}
    </div>
  );
}
