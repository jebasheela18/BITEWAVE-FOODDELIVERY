export default function Skeleton({ className = "" }) {
  return <div className={`animate-pulse rounded-2xl bg-neutral-200/80 ${className}`} aria-hidden="true" />;
}

export function RestaurantCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm">
      <Skeleton className="h-64 rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-full" />
      </div>
    </div>
  );
}
