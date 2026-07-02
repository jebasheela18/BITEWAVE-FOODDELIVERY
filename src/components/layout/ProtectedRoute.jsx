import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore.js";

// ─── Loading Spinner ────────────────────────────────────────────────────────
/**
 * Shown while Supabase is resolving the initial session.
 * Prevents a logged-in user from being flash-redirected to /login on refresh.
 */
function AuthLoader() {
  return (
    <div
      role="status"
      aria-label="Checking your session…"
      className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[#fffaf3] dark:bg-neutral-950"
    >
      {/* Animated logo mark */}
      <div className="relative grid h-16 w-16 place-items-center">
        {/* Spinning ring */}
        <span className="absolute inset-0 animate-spin rounded-full border-4 border-neutral-200 border-t-orange-500 dark:border-neutral-700 dark:border-t-orange-400" />
        {/* Inner dot */}
        <span className="h-6 w-6 rounded-full bg-gradient-to-br from-orange-400 to-rose-500 shadow-lg shadow-orange-200 dark:shadow-orange-900/40" />
      </div>

      <div className="text-center">
        <p className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">
          Checking your session…
        </p>
      </div>
    </div>
  );
}

// ─── ProtectedRoute ──────────────────────────────────────────────────────────
/**
 * Wraps a route to enforce authentication (and optionally admin role).
 *
 * Behaviour:
 *  1. While Supabase hasn't resolved the session yet → show <AuthLoader />
 *  2. No user after session check → redirect to /login (preserving `from`)
 *  3. requireAdmin=true but user isn't admin → redirect to /
 *  4. All checks pass → render children
 *
 * Props:
 *  @param {React.ReactNode} children    — The protected page/layout to render
 *  @param {boolean}         requireAdmin — If true, only admin users may proceed
 *  @param {string}          redirectTo   — Override the default /login redirect
 */
export default function ProtectedRoute({
  children,
  requireAdmin = false,
  redirectTo = "/login",
}) {
  const user = useAuthStore((s) => s.user);
  const sessionChecked = useAuthStore((s) => s.sessionChecked);
  const location = useLocation();

  // ── 1. Session is still being resolved ──────────────────────────────────
  if (!sessionChecked) {
    return <AuthLoader />;
  }

  // ── 2. Not authenticated ─────────────────────────────────────────────────
  if (!user) {
    return (
      <Navigate
        to={redirectTo}
        state={{ from: location }}
        replace
      />
    );
  }

  // ── 3. Authenticated but wrong role ─────────────────────────────────────
  if (requireAdmin && user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  // ── 4. All good — render the protected content ───────────────────────────
  return children;
}
