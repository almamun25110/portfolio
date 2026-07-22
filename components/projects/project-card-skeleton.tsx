export default function ProjectCardSkeleton() {
  return (
    <div
      className="
        overflow-hidden
        rounded-2xl
        border
        bg-card
      "
    >
      <div className="aspect-video animate-pulse bg-muted" />

      <div className="space-y-5 p-6">
        <div className="space-y-3">
          <div className="h-7 w-2/3 animate-pulse rounded-md bg-muted" />

          <div className="h-4 w-full animate-pulse rounded-md bg-muted" />

          <div className="h-4 w-4/5 animate-pulse rounded-md bg-muted" />
        </div>

        <div className="flex gap-2">
          <div className="h-7 w-20 animate-pulse rounded-full bg-muted" />

          <div className="h-7 w-24 animate-pulse rounded-full bg-muted" />

          <div className="h-7 w-20 animate-pulse rounded-full bg-muted" />
        </div>

        <div className="flex gap-3">
          <div className="h-10 w-28 animate-pulse rounded-md bg-muted" />

          <div className="h-10 w-24 animate-pulse rounded-md bg-muted" />
        </div>
      </div>
    </div>
  );
}