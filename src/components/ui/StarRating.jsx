import { Star } from "lucide-react";

export default function StarRating({ rating, size = 16, showValue = true }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`Rating: ${rating} out of 5`}>
      <Star size={size} fill="#ffb703" className="text-saffron" aria-hidden="true" />
      {showValue && <span className="text-sm font-black">{rating}</span>}
    </span>
  );
}
