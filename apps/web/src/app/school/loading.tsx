import { Skeleton, SkeletonCard, SkeletonTable, SkeletonList, SkeletonForm } from '@sms-pro/ui';

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-3">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
        <Skeleton className="h-9 w-32" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <SkeletonCard key={i} className="h-48" />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <SkeletonTable rows={4} columns={4} className="h-64" />
        <SkeletonList items={4} className="h-64 overflow-y-auto border rounded-xl border-slate-200 bg-white" />
      </div>

      <SkeletonForm fields={4} />
    </div>
  );
}