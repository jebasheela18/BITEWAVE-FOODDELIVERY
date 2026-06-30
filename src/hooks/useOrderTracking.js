import { useEffect, useState } from "react";
import { ORDER_STATUSES } from "../utils/constants.js";

export function useOrderTracking(orderId, initialStatus = "placed") {
  const [status, setStatus] = useState(initialStatus);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (!orderId) return;

    const statusKeys = ORDER_STATUSES.map((s) => s.key);
    const startIndex = statusKeys.indexOf(initialStatus);
    setStepIndex(startIndex >= 0 ? startIndex : 0);
    setStatus(initialStatus);

    if (initialStatus === "delivered") return;

    const interval = setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= statusKeys.length - 1) {
          clearInterval(interval);
          return prev;
        }
        const next = prev + 1;
        setStatus(statusKeys[next]);
        return next;
      });
    }, 8000);

    return () => clearInterval(interval);
  }, [orderId, initialStatus]);

  const current = ORDER_STATUSES.find((s) => s.key === status) ?? ORDER_STATUSES[0];

  return { status, stepIndex, current, statuses: ORDER_STATUSES };
}
