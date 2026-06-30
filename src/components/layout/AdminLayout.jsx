import { NavLink, Outlet, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Store,
  UtensilsCrossed,
  ShoppingBag,
  Users,
  Bike,
  Tag,
  MessageSquare,
  ArrowLeft,
} from "lucide-react";

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/restaurants", label: "Restaurants", icon: Store },
  { to: "/admin/menu-items", label: "Menu Items", icon: UtensilsCrossed },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/delivery-partners", label: "Delivery Partners", icon: Bike },
  { to: "/admin/offers", label: "Offers", icon: Tag },
  { to: "/admin/reviews", label: "Reviews", icon: MessageSquare },
];

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-neutral-50 pt-20">
      <div className="section-shell py-8">
        <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-neutral-500 hover:text-tomato">
          <ArrowLeft size={16} /> Back to site
        </Link>
        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="rounded-[2rem] bg-white p-4 shadow-sm">
            <h2 className="px-3 py-2 text-xs font-black uppercase tracking-[0.2em] text-neutral-400">Admin Panel</h2>
            <nav className="mt-2 space-y-1">
              {adminLinks.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
                      isActive ? "bg-tomato/10 text-tomato" : "text-neutral-600 hover:bg-neutral-50"
                    }`
                  }
                >
                  <Icon size={18} />
                  {label}
                </NavLink>
              ))}
            </nav>
          </aside>
          <main className="min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
