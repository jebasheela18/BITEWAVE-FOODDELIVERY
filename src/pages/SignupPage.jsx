import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Input from "../components/ui/Input.jsx";
import Button from "../components/ui/Button.jsx";
import { useAuthStore } from "../store/useAuthStore.js";
import { useNotificationStore } from "../store/useNotificationStore.js";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const signup = useAuthStore((s) => s.signup);
  const isLoading = useAuthStore((s) => s.isLoading);
  const user = useAuthStore((s) => s.user);
  const addToast = useNotificationStore((s) => s.addToast);
  const navigate = useNavigate();

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup({ name, email, password });
      addToast("Account created successfully!");
      navigate("/");
    } catch (error) {
      addToast(error.message, "error");
    }
  };

  return (
    <div className="section-shell flex min-h-[80vh] items-center justify-center py-16 pt-32">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-black">Create account</h1>
        <p className="mt-2 text-sm text-neutral-500">Join Paint for premium food delivery.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} autoComplete="new-password" />
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Creating..." : "Sign up"}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-neutral-500">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-tomato hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
