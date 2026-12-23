// Show the placeholder event-card layout while event data is loading.
export function EventSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl bg-white p-3 ring-1 ring-slate-200" aria-hidden="true">
      <div className="aspect-4/3 animate-pulse rounded-xl bg-slate-200" />
      <div className="flex flex-col gap-2 px-1 pb-1 pt-3">
        <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="h-3.5 w-1/2 animate-pulse rounded bg-slate-200" />
        <div className="h-3.5 w-2/3 animate-pulse rounded bg-slate-200" />
        <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
          <div className="h-5 w-20 animate-pulse rounded bg-slate-200" />
          <div className="h-8 w-16 animate-pulse rounded-full bg-slate-200" />
        </div>
      </div>
    </div>
  );
}