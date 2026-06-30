import { ArrowUp, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <button className="grid h-12 w-12 place-items-center rounded-full bg-mint text-white shadow-soft" aria-label="Chat with support">
        <MessageCircle size={20} />
      </button>
      {visible && (
        <button
          className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white shadow-soft dark:bg-white dark:text-ink"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
