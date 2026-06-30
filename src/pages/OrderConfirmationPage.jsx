import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import { orderService } from "../services/orderService.js";
import { formatCurrency, formatDate } from "../utils/formatters.js";

export default function OrderConfirmationPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    orderService.getById(orderId).then(setOrder);
  }, [orderId]);

  if (!order) {
    return <div className="section-shell py-32 pt-32 text-center">Loading order...</div>;
  }

  return (
    <div className="section-shell flex min-h-[70vh] flex-col items-center justify-center py-16 pt-32 text-center">
      <span className="mb-6 grid h-20 w-20 place-items-center rounded-full bg-mint/15 text-mint">
        <CheckCircle size={40} />
      </span>
      <h1 className="text-4xl font-black">Order confirmed!</h1>
      <p className="mt-3 max-w-md text-neutral-500">
        Your order from {order.restaurantName} has been placed. Estimated delivery in 25–35 minutes.
      </p>
      <div className="mt-8 w-full max-w-md rounded-[2rem] bg-white p-6 text-left shadow-sm">
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-neutral-500">Order ID</dt><dd className="font-bold">{order.id}</dd></div>
          <div className="flex justify-between"><dt className="text-neutral-500">Date</dt><dd className="font-bold">{formatDate(order.createdAt)}</dd></div>
          <div className="flex justify-between"><dt className="text-neutral-500">Total</dt><dd className="font-black text-tomato">{formatCurrency(order.totals.total)}</dd></div>
        </dl>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link to={`/orders/${order.id}/track`}>
          <Button>Track order</Button>
        </Link>
        <Link to="/restaurants">
          <Button variant="secondary">Order again</Button>
        </Link>
      </div>
    </div>
  );
}
