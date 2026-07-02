import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  Heart,
  LogOut,
  Menu,
  Moon,
  ShoppingBag,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { navLinks } from "../data/homeData.js";
import SearchBar from "./search/SearchBar.jsx";
import { restaurantService } from "../services/restaurantService.js";
import { useAuthStore } from "../store/useAuthStore.js";
import { useCartStore } from "../store/useCartStore.js";
import { useFavoritesStore } from "../store/useFavoritesStore.js";
import { usePreferencesStore } from "../store/usePreferencesStore.js";

const linkClass = ({ isActive }) =>
  `text-sm font-bold transition hover:text-tomato ${isActive ? "text-tomato" : "text-neutral-700 dark:text-neutral-300"}`;

function CountBadge({ count }) {
  if (!count) return null;
  return (
    <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-tomato px-1 text-[10px] font-black text-white">
      {count > 99 ? "99+" : count}
    </span>
  );
}

/** Avatar initials badge */
function Avatar({ name }) {
  const initials = name
    ? name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase()
    : "?";
  return (
    <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-rose-500 text-xs font-black text-white shadow-sm">
      {initials}
    </span>
  );
}

/** Dropdown menu shown when user is logged in */
function UserDropdown({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const firstName = user.name?.split(" ")[0] ?? "Account";

  // Close when clicking outside
  useEffect(() => {
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        id="navbar-user-menu-btn"
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white py-1.5 pl-2 pr-3 text-sm font-bold text-neutral-700 shadow-sm transition hover:border-orange-300 hover:shadow-md dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:border-orange-500"
      >
        <Avatar name={user.name} />
        <span className="hidden sm:inline">{firstName}</span>
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown panel */}
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-52 origin-top-right animate-fade-in rounded-2xl border border-neutral-100 bg-white shadow-2xl shadow-neutral-200/60 dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-neutral-950"
        >
          {/* User info header */}
          <div className="border-b border-neutral-100 px-4 py-3 dark:border-neutral-700">
            <p className="truncate text-sm font-black text-neutral-900 dark:text-white">
              {user.name}
            </p>
            <p className="truncate text-xs text-neutral-400">{user.email}</p>
          </div>

          {/* Menu items */}
          <div className="p-1.5">
            <Link
              to="/profile"
              id="navbar-profile-link"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-neutral-700 transition hover:bg-orange-50 hover:text-orange-600 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-orange-400"
            >
              <User size={15} />
              Profile
            </Link>

            <button
              type="button"
              id="navbar-logout-btn"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onLogout();
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-neutral-800"
            >
              <LogOut size={15} />
              Log out
            </button>
          </div>
        </div>
      )}
    </div>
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

  const handleLogout = async () => {
    await logout();
    navigate("/");
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-950/80">
      <nav
        className="section-shell flex h-20 items-center justify-between gap-4"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-white shadow-soft">
            <Sparkles size={22} />
          </span>
          <span className="hidden sm:block">
            <span className="block text-xl font-black tracking-tight">BITEWAVE</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-tomato">
              Food studio
            </span>
          </span>
        </Link>

        {/* Desktop search — passes full restaurant data for suggestions */}
        <div className="hidden flex-1 justify-center lg:flex">
          <SearchBar restaurants={restaurants} className="w-full max-w-md" />
        </div>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-6 xl:flex">
          {navLinks.map((link) => (
            <NavLink key={link.label} to={link.to} className={linkClass} end={link.end}>
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right-side actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Wishlist */}
          <Link
            to="/wishlist"
            aria-label={`Wishlist (${favCount})`}
            className="relative hidden h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white sm:grid dark:border-neutral-800 dark:bg-neutral-900"
          >
            <Heart size={18} className="text-tomato" />
            <CountBadge count={favCount} />
          </Link>

          {/* Theme toggle */}
          <button
            type="button"
            id="navbar-theme-toggle"
            onClick={toggleTheme}
            className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            aria-label={`Cart (${cartCount} items)`}
            className="relative grid h-11 w-11 place-items-center rounded-full bg-ink text-white shadow-soft transition hover:-translate-y-0.5"
          >
            <ShoppingBag size={18} />
            <CountBadge count={cartCount} />
          </Link>

          {/* ── Auth section ── */}
          {user ? (
            /* Logged-in: show user dropdown */
            <div className="hidden md:block">
              <UserDropdown user={user} onLogout={handleLogout} />
            </div>
          ) : (
            /* Logged-out: show Login + Sign Up */
            <div className="hidden items-center gap-2 md:flex">
              <Link
                to="/login"
                id="navbar-login-link"
                className="inline-flex h-10 items-center rounded-full border border-neutral-200 bg-white px-4 text-sm font-bold text-neutral-700 transition hover:border-orange-300 hover:text-orange-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:border-orange-500"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                id="navbar-signup-link"
                className="inline-flex h-10 items-center rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-4 text-sm font-extrabold text-white shadow-md shadow-orange-200 transition hover:-translate-y-0.5 hover:shadow-lg dark:shadow-orange-900/40"
              >
                Sign up
              </Link>
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            type="button"
            id="navbar-mobile-menu-btn"
            className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 bg-white xl:hidden dark:border-neutral-800 dark:bg-neutral-900"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile drawer ── */}
      {mobileOpen && (
        <div className="border-t border-neutral-100 bg-white px-5 py-4 xl:hidden dark:border-neutral-800 dark:bg-neutral-950">
          <SearchBar restaurants={restaurants} className="mb-4" />
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.end}
                className={linkClass}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}

            <div className="my-2 h-px bg-neutral-100 dark:bg-neutral-800" />

            {user ? (
              <>
                {/* User header in mobile */}
                <div className="flex items-center gap-3 py-2">
                  <Avatar name={user.name} />
                  <div>
                    <p className="text-sm font-black text-neutral-900 dark:text-white">
                      {user.name}
                    </p>
                    <p className="text-xs text-neutral-400">{user.email}</p>
                  </div>
                </div>
                <Link
                  to="/profile"
                  id="navbar-mobile-profile-link"
                  className="flex items-center gap-2 py-2 text-sm font-bold text-neutral-700 dark:text-neutral-300"
                  onClick={() => setMobileOpen(false)}
                >
                  <User size={15} /> Profile
                </Link>
                <Link
                  to="/wishlist"
                  className="flex items-center gap-2 py-2 text-sm font-bold text-neutral-700 dark:text-neutral-300"
                  onClick={() => setMobileOpen(false)}
                >
                  <Heart size={15} /> Wishlist
                </Link>
                <button
                  type="button"
                  id="navbar-mobile-logout-btn"
                  onClick={handleLogout}
                  className="flex items-center gap-2 py-2 text-left text-sm font-bold text-rose-600"
                >
                  <LogOut size={15} /> Log out
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2 pt-1">
                <Link
                  to="/login"
                  id="navbar-mobile-login-link"
                  className="flex items-center justify-center rounded-xl border border-neutral-200 py-2.5 text-sm font-bold text-neutral-700 dark:border-neutral-700 dark:text-neutral-300"
                  onClick={() => setMobileOpen(false)}
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  id="navbar-mobile-signup-link"
                  className="flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 py-2.5 text-sm font-extrabold text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign up free
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
