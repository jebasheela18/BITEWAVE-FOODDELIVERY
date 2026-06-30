import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore.js";

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const user = useAuthStore((s) => s.user);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requireAdmin && user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}
