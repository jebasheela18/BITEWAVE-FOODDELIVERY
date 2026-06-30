import { useEffect, useState } from "react";
import { Heart, LogOut, Menu, Moon, ShoppingBag, Sparkles, Sun, User, X } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { navLinks } from "../data/homeData.js";
import SearchBar from "./search/SearchBar.jsx";
import { restaurantService } from "../services/restaurantService.js";
import { useAuthStore } from "../store/useAuthStore.js";
import { useCartStore } from "../store/useCartStore.js";
import { useFavoritesStore } from "../store/useFavoritesStore.js";
import { usePreferencesStore } from "../store/usePreferencesStore.js";

const linkClass = ({ isActive }) =>
  `text-sm font-bold transition hover:text-tomato ${isActive ? "text-tomato" : "text-neutral-700"}`;

function CountBadge({ count }) {
  if (!count) return null;
  return (
    <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-tomato px-1 text-[10px] font-black text-white">
      {count > 99 ? "99+" : count}
    </span>
  );
}

export default function Navbar() {
  const [restaurants, setRestaurants] = useState([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const cartCount = useCartStore((s) => s.getItemCount());
  const favCount = useFavoritesStore((s) => s.count());
  const theme = usePreferencesStore((s) => s.theme);
  const toggleTheme = usePreferencesStore((s) => s.toggleTheme);
  const navigate = useNavigate();

  useEffect(() => {
    restaurantService.getAll().then(setRestaurants);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-950/80">
      <nav className="section-shell flex h-20 items-center justify-between gap-4" aria-label="Main navigation">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-white shadow-soft">
            <Sparkles size={22} />
          </span>
          <span className="hidden sm:block">
            <span className="block text-xl font-black tracking-tight">BITEWAVE</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-tomato">Food studio</span>
          </span>
        </Link>

        <div className="hidden flex-1 justify-center lg:flex">
          <SearchBar restaurants={restaurants} className="w-full max-w-md" />
        </div>

        <div className="hidden items-center gap-6 xl:flex">
          {navLinks.map((link) => (
            <NavLink key={link.label} to={link.to} className={linkClass} end={link.end}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link to="/wishlist" className="relative hidden h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white sm:grid dark:border-neutral-800 dark:bg-neutral-900" aria-label={`Wishlist (${favCount})`}>
            <Heart size={18} className="text-tomato" />
            <CountBadge count={favCount} />
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link to="/cart" className="relative grid h-11 w-11 place-items-center rounded-full bg-ink text-white shadow-soft transition hover:-translate-y-0.5" aria-label={`Cart (${cartCount} items)`}>
            <ShoppingBag size={18} />
            <CountBadge count={cartCount} />
          </Link>

          {user ? (
            <div className="hidden items-center gap-2 md:flex">
              <Link to="/profile" className="inline-flex h-11 items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 text-sm font-bold">
                <User size={16} /> {user.name.split(" ")[0]}
              </Link>
              <button type="button" onClick={handleLogout} aria-label="Sign out" className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-500 hover:text-tomato">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="hidden h-11 items-center rounded-full bg-tomato px-5 text-sm font-extrabold text-white shadow-glow md:inline-flex">
              Sign in
            </Link>
          )}

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white xl:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-neutral-100 bg-white px-5 py-4 xl:hidden">
          <SearchBar restaurants={restaurants} className="mb-4" />
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink key={link.label} to={link.to} end={link.end} className={linkClass} onClick={() => setMobileOpen(false)}>
                {link.label}
              </NavLink>
            ))}
            {user ? (
              <>
                <Link to="/profile" className="py-2 text-sm font-bold text-neutral-700" onClick={() => setMobileOpen(false)}>Profile</Link>
                <Link to="/wishlist" className="py-2 text-sm font-bold text-neutral-700" onClick={() => setMobileOpen(false)}>Wishlist</Link>
                <button type="button" onClick={handleLogout} className="py-2 text-left text-sm font-bold text-tomato">Sign out</button>
              </>
            ) : (
              <Link to="/login" className="py-2 text-sm font-bold text-tomato" onClick={() => setMobileOpen(false)}>Sign in</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
