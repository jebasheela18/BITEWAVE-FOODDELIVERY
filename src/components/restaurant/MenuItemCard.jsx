import { memo } from "react";
import { Plus } from "lucide-react";
import LazyImage from "../ui/LazyImage.jsx";
import Badge from "../ui/Badge.jsx";
import { formatCurrency } from "../../utils/formatters.js";

function MenuItemCard({ item, onAdd }) {
  return (
    <article className="flex gap-4 rounded-[1.5rem] border border-neutral-100 bg-white p-4 shadow-sm">
      <LazyImage src={item.image} alt={item.name} className="h-24 w-24 shrink-0 rounded-2xl" />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-black text-ink">{item.name}</h4>
            <p className="mt-0.5 text-xs font-semibold text-neutral-400">{item.category}</p>
          </div>
          {item.isPopular && <Badge variant="tomato">Popular</Badge>}
        </div>
        <p className="mt-1 line-clamp-2 text-sm text-neutral-500">{item.description}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-black text-ink">{formatCurrency(item.price)}</span>
          <button
            type="button"
            onClick={() => onAdd(item)}
            aria-label={`Add ${item.name} to cart`}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-tomato px-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5"
          >
            <Plus size={16} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(MenuItemCard);
