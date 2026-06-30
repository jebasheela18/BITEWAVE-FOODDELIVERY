import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { CreditCard, MapPin } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import { useAuthStore } from "../store/useAuthStore.js";
import { useCartStore } from "../store/useCartStore.js";
import { useNotificationStore } from "../store/useNotificationStore.js";
import { orderService } from "../services/orderService.js";
import { formatCurrency } from "../utils/formatters.js";

export default function CheckoutPage() {
  const user = useAuthStore((s) => s.user);
  const { items, getTotals, couponCode, clearCart, restaurantId } = useCartStore();
  const addToast = useNotificationStore((s) => s.addToast);
  const navigate = useNavigate();
  const totals = getTotals();
  const [selectedAddress, setSelectedAddress] = useState(user?.addresses?.find((a) => a.isDefault)?.id || user?.addresses?.[0]?.id || "");
  const [selectedPayment, setSelectedPayment] = useState(user?.paymentMethods?.find((p) => p.isDefault)?.id || user?.paymentMethods?.[0]?.id || "");
  const [submitting, setSubmitting] = useState(false);

  if (!user) return <Navigate to="/login" state={{ from: { pathname: "/checkout" } }} replace />;
  if (!items.length) return <Navigate to="/cart" replace />;

  const handlePlaceOrder = async () => {
    if (!selectedAddress || !selectedPayment) {
      addToast("Please select address and payment method", "error");
      return;
    }
    setSubmitting(true);
    try {
      const address = user.addresses.find((a) => a.id === selectedAddress);
      const payment = user.paymentMethods.find((p) => p.id === selectedPayment);
      const order = await orderService.createOrder({
        userId: user.id,
        customerName: user.name,
        items: [...items],
        restaurantId,
        restaurantName: items[0]?.restaurantName,
        address,
        payment,
        couponCode,
        totals,
      });
      clearCart();
      addToast("Order placed successfully!");
      navigate(`/orders/${order.id}/confirmation`);
    } catch {
      addToast("Failed to place order", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section-shell py-16 pt-32">
      <h1 className="text-4xl font-black">Checkout</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="rounded-[2rem] bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-black">
              <MapPin size={20} className="text-tomato" /> Delivery address
            </h2>
            {user.addresses?.length ? (
              <div className="mt-4 space-y-3">
                {user.addresses.map((addr) => (
                  <label key={addr.id} className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 transition ${selectedAddress === addr.id ? "border-tomato bg-tomato/5" : "border-neutral-100"}`}>
                    <input type="radio" name="address" value={addr.id} checked={selectedAddress === addr.id} onChange={() => setSelectedAddress(addr.id)} className="mt-1" />
                    <div>
                      <p className="font-bold">{addr.label}</p>
                      <p className="text-sm text-neutral-500">{addr.street}, {addr.city} {addr.zip}</p>
                    </div>
                  </label>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-neutral-500">No saved addresses. Add one in your profile.</p>
            )}
          </section>

          <section className="rounded-[2rem] bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-black">
              <CreditCard size={20} className="text-tomato" /> Payment method
            </h2>
            {user.paymentMethods?.length ? (
              <div className="mt-4 space-y-3">
                {user.paymentMethods.map((pm) => (
                  <label key={pm.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition ${selectedPayment === pm.id ? "border-tomato bg-tomato/5" : "border-neutral-100"}`}>
                    <input type="radio" name="payment" value={pm.id} checked={selectedPayment === pm.id} onChange={() => setSelectedPayment(pm.id)} />
                    <p className="font-bold">{pm.label}</p>
                  </label>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-neutral-500">No saved payment methods.</p>
            )}
          </section>
        </div>

        <aside className="rounded-[2rem] bg-white p-6 shadow-soft lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-xl font-black">Order summary</h2>
          <ul className="mt-4 space-y-2">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between text-sm">
                <span className="text-neutral-600">{item.quantity}x {item.name}</span>
                <span className="font-bold">{formatCurrency(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2 border-t border-neutral-100 pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-neutral-500">Subtotal</dt><dd>{formatCurrency(totals.subtotal)}</dd></div>
            {totals.discount > 0 && <div className="flex justify-between text-mint"><dt>Discount</dt><dd>-{formatCurrency(totals.discount)}</dd></div>}
            <div className="flex justify-between"><dt className="text-neutral-500">Delivery</dt><dd>{totals.deliveryFee === 0 ? "Free" : formatCurrency(totals.deliveryFee)}</dd></div>
            <div className="flex justify-between"><dt className="text-neutral-500">Tax</dt><dd>{formatCurrency(totals.tax)}</dd></div>
            <div className="flex justify-between pt-2 text-base font-black"><dt>Total</dt><dd className="text-tomato">{formatCurrency(totals.total)}</dd></div>
          </dl>
          <Button className="mt-6 w-full" size="lg" onClick={handlePlaceOrder} disabled={submitting}>
            {submitting ? "Placing order..." : "Place order"}
          </Button>
        </aside>
      </div>
    </div>
  );
}
