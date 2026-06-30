export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[2rem] border border-dashed border-neutral-200 bg-white/60 px-6 py-16 text-center">
      {Icon && (
        <span className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-neutral-100 text-neutral-400">
          <Icon size={28} />
        </span>
      )}
      <h3 className="text-xl font-black text-ink">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm leading-6 text-neutral-500">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
