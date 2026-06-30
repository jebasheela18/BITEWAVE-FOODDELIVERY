export default function Badge({ children, variant = "default", className = "" }) {
  const variants = {
    default: "bg-saffron text-ink",
    tomato: "bg-tomato text-white",
    mint: "bg-mint/15 text-mint",
    neutral: "bg-neutral-100 text-neutral-600",
  };

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-black ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
