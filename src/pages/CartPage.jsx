import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2, Tag } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import { useCartStore } from "../store/useCartStore.js";
import { useNotificationStore } from "../store/useNotificationStore.js";
import { formatCurrency } from "../utils/formatters.js";

export default function CartPage() {
  const { items, updateQuantity, removeItem, applyCoupon, clearCoupon, couponCode, getTotals } = useCartStore();
  const addToast = useNotificationStore((s) => s.addToast);
  const [couponInput, setCouponInput] = useState("");
  const totals = getTotals();

  const handleApplyCoupon = () => {
    const result = applyCoupon(couponInput);
    addToast(result.success ? result.message : result.message, result.success ? "success" : "error");
  };

  if (!items.length) {
    return (
      <div className="section-shell py-16 pt-32">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Browse restaurants and add dishes to get started."
          action={
            <Link to="/restaurants">
              <Button>Browse restaurants</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="section-shell py-16 pt-32">
      <h1 className="text-4xl font-black">Your cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {items.map((item) => (
            <article key={item.id} className="flex gap-4 rounded-[1.5rem] bg-white p-4 shadow-sm">
              <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" loading="lazy" />
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-black">{item.name}</h3>
                    <p className="text-xs text-neutral-400">{item.restaurantName}</p>
                  </div>
                  <button type="button" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`} className="text-neutral-400 hover:text-tomato">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 p-1">
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity" className="grid h-8 w-8 place-items-center rounded-full hover:bg-white">
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center text-sm font-black">{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity" className="grid h-8 w-8 place-items-center rounded-full hover:bg-white">
                      <Plus size={14} />
                    </button>
                  </div>
                  <span className="font-black">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="rounded-[2rem] bg-white p-6 shadow-soft lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-xl font-black">Order summary</h2>

          <div className="mt-5 flex gap-2">
            <input
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              placeholder="Coupon code"
              className="h-11 flex-1 rounded-xl border border-neutral-200 px-3 text-sm font-medium outline-none focus:border-tomato"
              aria-label="Coupon code"
            />
            <button type="button" onClick={handleApplyCoupon} className="inline-flex h-11 items-center gap-1 rounded-xl bg-neutral-100 px-4 text-sm font-bold hover:bg-neutral-200">
              <Tag size={14} /> Apply
            </button>
          </div>
          {couponCode && (
            <p className="mt-2 text-xs font-bold text-mint">
              {couponCode} applied · <button type="button" onClick={clearCoupon} className="underline">Remove</button>
            </p>
          )}

          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-neutral-500">Subtotal</dt><dd className="font-bold">{formatCurrency(totals.subtotal)}</dd></div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-mint"><dt>Discount</dt><dd className="font-bold">-{formatCurrency(totals.discount)}</dd></div>
            )}
            <div className="flex justify-between"><dt className="text-neutral-500">Delivery</dt><dd className="font-bold">{totals.deliveryFee === 0 ? "Free" : formatCurrency(totals.deliveryFee)}</dd></div>
            <div className="flex justify-between"><dt className="text-neutral-500">Tax</dt><dd className="font-bold">{formatCurrency(totals.tax)}</dd></div>
            <div className="flex justify-between border-t border-neutral-100 pt-3 text-base">
              <dt className="font-black">Total</dt>
              <dd className="font-black text-tomato">{formatCurrency(totals.total)}</dd>
            </div>
          </dl>

          <Link to="/checkout" className="mt-6 block">
            <Button className="w-full" size="lg">Proceed to checkout</Button>
          </Link>
        </aside>
      </div>
    </div>
  );
}
