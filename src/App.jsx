import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ToastContainer from "./components/ui/ToastContainer.jsx";
import FloatingActions from "./components/ui/FloatingActions.jsx";
import ProtectedRoute from "./components/layout/ProtectedRoute.jsx";
import AdminLayout from "./components/layout/AdminLayout.jsx";
import Skeleton from "./components/ui/Skeleton.jsx";
import { usePreferencesStore } from "./store/usePreferencesStore.js";

const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const LoginPage = lazy(() => import("./pages/LoginPage.jsx"));
const SignupPage = lazy(() => import("./pages/SignupPage.jsx"));
const RestaurantsPage = lazy(() => import("./pages/RestaurantsPage.jsx"));
const RestaurantDetailPage = lazy(() => import("./pages/RestaurantDetailPage.jsx"));
const CategoriesPage = lazy(() => import("./pages/CategoriesPage.jsx"));
const OffersPage = lazy(() => import("./pages/OffersPage.jsx"));
const WishlistPage = lazy(() => import("./pages/WishlistPage.jsx"));
const AboutPage = lazy(() => import("./pages/AboutPage.jsx"));
const ContactPage = lazy(() => import("./pages/ContactPage.jsx"));
const CartPage = lazy(() => import("./pages/CartPage.jsx"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage.jsx"));
const OrderConfirmationPage = lazy(() => import("./pages/OrderConfirmationPage.jsx"));
const ProfilePage = lazy(() => import("./pages/ProfilePage.jsx"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard.jsx"));
const AdminRestaurants = lazy(() => import("./pages/admin/AdminRestaurants.jsx"));
const AdminMenuItems = lazy(() => import("./pages/admin/AdminMenuItems.jsx"));
const AdminOrders = lazy(() => import("./pages/admin/AdminOrders.jsx"));
const AdminCustomers = lazy(() => import("./pages/admin/AdminCustomers.jsx"));
const AdminDeliveryPartners = lazy(() => import("./pages/admin/AdminDeliveryPartners.jsx"));
const AdminOffers = lazy(() => import("./pages/admin/AdminOffers.jsx"));
const AdminReviews = lazy(() => import("./pages/admin/AdminReviews.jsx"));

function PageLoader() {
  return (
    <div className="section-shell space-y-4 py-32">
      <Skeleton className="h-12 w-64" />
      <Skeleton className="h-64 w-full" />
      <Skeleton className="h-40 w-full" />
    </div>
  );
}

function AppShell({ children, showFooter = true }) {
  return (
    <>
      {children}
      {showFooter && <Footer />}
    </>
  );
}

export default function App() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  const theme = usePreferencesStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <main className="min-h-screen bg-[#fffaf3] text-ink transition-colors dark:bg-neutral-950">
      {!isAdmin && <Navbar />}
      <ToastContainer />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<AppShell><HomePage /></AppShell>} />
          <Route path="/login" element={<AppShell showFooter={false}><LoginPage /></AppShell>} />
          <Route path="/signup" element={<AppShell showFooter={false}><SignupPage /></AppShell>} />
          <Route path="/restaurants" element={<AppShell showFooter={false}><RestaurantsPage /></AppShell>} />
          <Route path="/restaurants/:id" element={<AppShell showFooter={false}><RestaurantDetailPage /></AppShell>} />
          <Route path="/categories" element={<AppShell><CategoriesPage /></AppShell>} />
      
          <Route path="/offers" element={<AppShell><OffersPage /></AppShell>} />
          <Route path="/wishlist" element={<AppShell><WishlistPage /></AppShell>} />
          <Route path="/about" element={<AppShell><AboutPage /></AppShell>} />
          <Route path="/contact" element={<AppShell><ContactPage /></AppShell>} />
          <Route path="/cart" element={<AppShell showFooter={false}><CartPage /></AppShell>} />
          <Route path="/checkout" element={<AppShell showFooter={false}><CheckoutPage /></AppShell>} />
          <Route path="/orders/:orderId/confirmation" element={<AppShell showFooter={false}><OrderConfirmationPage /></AppShell>} />
          <Route path="/profile" element={<AppShell showFooter={false}><ProfilePage /></AppShell>} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute requireAdmin>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="restaurants" element={<AdminRestaurants />} />
            <Route path="menu-items" element={<AdminMenuItems />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="delivery-partners" element={<AdminDeliveryPartners />} />
            <Route path="offers" element={<AdminOffers />} />
            <Route path="reviews" element={<AdminReviews />} />
          </Route>
        </Routes>
      </Suspense>
      {!isAdmin && <FloatingActions />}
    </main>
  );
}
