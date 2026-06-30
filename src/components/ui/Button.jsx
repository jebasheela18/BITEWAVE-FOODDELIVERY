export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  disabled,
  ...props
}) {
  const variants = {
    primary: "bg-tomato text-white shadow-glow hover:-translate-y-0.5",
    secondary: "border border-neutral-200 bg-white text-ink shadow-sm hover:-translate-y-0.5",
    dark: "bg-ink text-white shadow-soft hover:bg-neutral-800",
    ghost: "text-neutral-600 hover:text-tomato",
  };
  const sizes = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-6 text-sm",
    lg: "h-14 px-7 text-base",
  };

  return (
    <button
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-extrabold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
