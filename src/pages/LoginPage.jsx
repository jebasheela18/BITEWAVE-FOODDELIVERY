import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import Input from "../components/ui/Input.jsx";
import Button from "../components/ui/Button.jsx";
import { useAuthStore } from "../store/useAuthStore.js";
import { useNotificationStore } from "../store/useNotificationStore.js";

export default function LoginPage() {
  const [email, setEmail] = useState("user@paint.com");
  const [password, setPassword] = useState("password123");
  const login = useAuthStore((s) => s.login);
  const isLoading = useAuthStore((s) => s.isLoading);
  const user = useAuthStore((s) => s.user);
  const addToast = useNotificationStore((s) => s.addToast);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  if (user) return <Navigate to={from} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      addToast("Welcome back!");
      navigate(from);
    } catch {
      addToast("Invalid credentials", "error");
    }
  };

  return (
    <div className="section-shell flex min-h-[80vh] items-center justify-center py-16 pt-32">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-black">Sign in</h1>
        <p className="mt-2 text-sm text-neutral-500">Access your orders, favorites, and profile.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-neutral-500">
          No account?{" "}
          <Link to="/signup" className="font-bold text-tomato hover:underline">Create one</Link>
        </p>
        <p className="mt-4 rounded-xl bg-neutral-50 p-3 text-xs text-neutral-500">
          Demo: user@paint.com / password123 · Admin: admin@paint.com / admin123
        </p>
      </div>
    </div>
  );
}
