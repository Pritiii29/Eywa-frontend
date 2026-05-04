export function Skeleton({ className = '' }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-slate-200/90 dark:bg-slate-700/80 ${className}`}
      aria-hidden
    />
  )
}

export function PlanCardSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
      <Skeleton className="h-5 w-2/3" />
      <Skeleton className="mt-4 h-3 w-full" />
      <Skeleton className="mt-2 h-3 w-5/6" />
      <Skeleton className="mt-6 h-10 w-full" />
    </div>
  )
}

export function BlogFeaturedSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900 lg:flex lg:min-h-[280px]">
      <Skeleton className="aspect-[5/4] shrink-0 rounded-none sm:aspect-[16/10] lg:aspect-auto lg:w-[46%] lg:min-h-[280px]" />
      <div className="flex flex-1 flex-col gap-4 p-7 sm:p-9">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-8 w-full max-w-lg" />
        <Skeleton className="h-8 w-5/6 max-w-md" />
        <Skeleton className="mt-2 h-4 w-full max-w-xl" />
        <Skeleton className="h-4 w-full max-w-lg" />
        <Skeleton className="mt-4 h-10 w-36 rounded-xl" />
      </div>
    </div>
  )
}

export function BlogCompactSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <Skeleton className="aspect-[16/10] w-full rounded-none" />
      <div className="space-y-3 p-5 sm:p-6">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-11/12" />
        <Skeleton className="mt-4 h-12 w-full rounded-xl" />
      </div>
    </div>
  )
}
