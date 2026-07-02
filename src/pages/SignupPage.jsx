import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Eye, EyeOff, User, Mail, Lock, UserPlus } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore.js";
import { useNotificationStore } from "../store/useNotificationStore.js";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const signup = useAuthStore((s) => s.signup);
  const isLoading = useAuthStore((s) => s.isLoading);
  const user = useAuthStore((s) => s.user);
  const addToast = useNotificationStore((s) => s.addToast);
  const navigate = useNavigate();

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      addToast("Password must be at least 6 characters", "error");
      return;
    }
    try {
      await signup({ name: name.trim(), email, password });
      addToast("Account created! Welcome to BITEWAVE 🎉");
      navigate("/", { replace: true });
    } catch (err) {
      addToast(err.message || "Failed to create account", "error");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-50 via-white to-orange-50 px-4 py-20 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950">
      {/* Card */}
      <div className="w-full max-w-md animate-fade-in">
        {/* Logo mark */}
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-orange-500 shadow-lg shadow-violet-200 dark:shadow-violet-900/40">
            <UserPlus size={28} className="text-white" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-neutral-900 dark:text-white">
            Create an account
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Join BITEWAVE — premium food, delivered fast
          </p>
        </div>

        {/* Form card */}
        <div className="rounded-3xl border border-white/80 bg-white/90 p-8 shadow-2xl shadow-neutral-200/60 backdrop-blur-sm dark:border-neutral-700/60 dark:bg-neutral-900/90 dark:shadow-neutral-950">
          <form onSubmit={handleSubmit} id="signup-form" className="space-y-5">
            {/* Full name */}
            <div className="space-y-1.5">
              <label
                htmlFor="signup-name"
                className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300"
              >
                Full name
              </label>
              <div className="relative">
                <User
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
                />
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Smith"
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-3 pl-10 pr-4 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:placeholder-neutral-500 dark:focus:border-violet-500 dark:focus:ring-violet-500/20"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="signup-email"
                className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300"
              >
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
                />
                <input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-3 pl-10 pr-4 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:placeholder-neutral-500 dark:focus:border-violet-500 dark:focus:ring-violet-500/20"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label
                htmlFor="signup-password"
                className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300"
              >
                Password
                <span className="ml-1.5 font-normal text-neutral-400">
                  (min. 6 characters)
                </span>
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
                />
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-3 pl-10 pr-11 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:placeholder-neutral-500 dark:focus:border-violet-500 dark:focus:ring-violet-500/20"
                />
                <button
                  type="button"
                  id="signup-toggle-password"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {/* Strength indicator */}
              {password && (
                <div className="flex gap-1 pt-1">
                  {[6, 10, 14].map((threshold, i) => (
                    <div
                      key={threshold}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        password.length >= threshold
                          ? i === 0
                            ? "bg-red-400"
                            : i === 1
                            ? "bg-amber-400"
                            : "bg-emerald-400"
                          : "bg-neutral-200 dark:bg-neutral-700"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Submit */}
            <button
              id="signup-submit"
              type="submit"
              disabled={isLoading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-orange-500 py-3 text-sm font-bold text-white shadow-md shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-300 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 dark:shadow-violet-900/40"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Creating account…
                </span>
              ) : (
                "Create account"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-700" />
            <span className="text-xs text-neutral-400">or</span>
            <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-700" />
          </div>

          {/* Footer links */}
          <p className="text-center text-sm text-neutral-500 dark:text-neutral-400">
            Already have an account?{" "}
            <Link
              to="/login"
              id="signup-login-link"
              className="font-bold text-violet-500 hover:text-orange-500 hover:underline dark:text-violet-400"
            >
              Sign in
            </Link>
          </p>
        </div>

        {/* Terms note */}
        <p className="mt-5 text-center text-xs text-neutral-400 dark:text-neutral-600">
          By creating an account you agree to our Terms of Service &amp; Privacy Policy.
        </p>
      </div>
    </div>
  );
}
