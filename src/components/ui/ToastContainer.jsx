import { CheckCircle, AlertCircle, Info } from "lucide-react";
import { useNotificationStore } from "../../store/useNotificationStore.js";

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
};

export default function ToastContainer() {
  const toasts = useNotificationStore((s) => s.toasts);

  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3" role="region" aria-live="polite">
      {toasts.map((toast) => {
        const Icon = icons[toast.type] ?? Info;
        return (
          <div
            key={toast.id}
            className="flex items-center gap-3 rounded-2xl bg-ink px-5 py-3.5 text-sm font-semibold text-white shadow-soft"
          >
            <Icon size={18} className={toast.type === "error" ? "text-tomato" : "text-mint"} />
            {toast.message}
          </div>
        );
      })}
    </div>
  );
}
