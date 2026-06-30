export default function Input({ label, error, id, className = "", ...props }) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="mb-2 block text-sm font-bold text-neutral-700 dark:text-neutral-200">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-medium outline-none transition focus:border-tomato focus:ring-2 focus:ring-tomato/20 dark:bg-neutral-950 dark:text-white ${
          error ? "border-red-400" : "border-neutral-200"
        }`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="mt-1.5 text-xs font-semibold text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
