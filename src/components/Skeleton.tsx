import React from 'react';

type SkeletonProps = React.HTMLAttributes<HTMLDivElement>;

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', ...props }) => (
  <div
    aria-hidden="true"
    className={`animate-pulse rounded-xl bg-slate-700/40 ${className}`}
    {...props}
  />
);

export const KpiMetricRowSkeleton: React.FC = () => (
  <div
    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none"
    role="status"
    aria-label="Loading KPI metrics"
  >
    {[
      { badge: 'bg-cyan-400/10 border-cyan-400/15', bar: 'bg-cyan-400/20', chart: true },
      { badge: 'bg-amber-400/10 border-amber-400/15', bar: 'bg-amber-400/20', chart: false },
      { badge: 'bg-indigo-400/10 border-indigo-400/15', bar: 'bg-indigo-400/20', chart: false },
      { badge: 'bg-rose-400/10 border-rose-400/15', bar: 'bg-rose-400/20', chart: false }
    ].map(({ badge, bar, chart }, cardIndex) => (
      <div
        key={cardIndex}
        className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-4 shadow-xl relative overflow-hidden min-h-[104px]"
      >
        <div className="flex items-center justify-between mb-2 gap-3">
          <Skeleton className="h-2.5 w-28" />
          <Skeleton className={`h-4 w-20 rounded-full border ${badge}`} />
        </div>
        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-8 w-16 rounded-lg" />
          <Skeleton className="h-4 w-24 rounded-lg" />
        </div>
        {chart ? (
          <div className="mt-3 flex items-end gap-1 h-3">
            {[30, 45, 60, 50, 75, 90, 85, 95].map((height, index) => (
              <Skeleton
                key={index}
                className={`flex-1 rounded-t rounded-b-none ${bar}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        ) : (
          <div className="mt-3 w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
            <Skeleton className={`h-full w-2/3 rounded-full ${bar}`} />
          </div>
        )}
      </div>
    ))}
  </div>
);

export const InspectorSkeleton: React.FC = () => (
  <div
    className="bg-slate-900/85 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-5 shadow-2xl space-y-4 select-none"
    role="status"
    aria-label="Loading incident inspector"
  >
    <div className="flex items-start justify-between pb-3 border-b border-slate-800">
      <div className="space-y-2 pr-2 flex-1">
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-20 rounded-full bg-cyan-400/15" />
          <Skeleton className="h-4 w-14 rounded-full bg-amber-400/15" />
          <Skeleton className="h-4 w-24 rounded-full bg-indigo-400/15" />
        </div>
        <Skeleton className="h-4 w-3/4 rounded-lg" />
      </div>
      <Skeleton className="h-8 w-8 rounded-lg shrink-0" />
    </div>

    <Skeleton className="h-3 w-3/4 rounded-lg" />

    <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-slate-950/70">
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <Skeleton className="h-12 w-12 rounded-2xl bg-indigo-400/15" />
        <Skeleton className="h-3 w-40 rounded-lg" />
        <Skeleton className="h-2.5 w-48 rounded-lg" />
      </div>
      <Skeleton className="absolute top-3 right-3 h-6 w-36 rounded-xl bg-slate-700/40" />
    </div>

    <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 space-y-2">
      <Skeleton className="h-2.5 w-full rounded-lg" />
      <Skeleton className="h-2.5 w-5/6 rounded-lg" />
      <Skeleton className="h-2.5 w-2/3 rounded-lg" />
    </div>

    <div className="flex items-center justify-between gap-3 p-3.5 bg-slate-950/90 rounded-2xl border border-slate-800 shadow-lg">
      <div className="space-y-2">
        <Skeleton className="h-2.5 w-24 rounded-lg" />
        <Skeleton className="h-4 w-36 rounded-lg" />
      </div>
      <Skeleton className="h-10 w-36 rounded-xl bg-indigo-400/15" />
    </div>

    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Skeleton className="h-2.5 w-40 rounded-lg" />
        <Skeleton className="h-2.5 w-16 rounded-lg" />
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {[0, 1, 2, 3, 4].map((stage) => (
          <div
            key={stage}
            className="p-2 rounded-xl border border-slate-800/80 bg-slate-950/40 h-12 flex flex-col justify-between items-center"
          >
            <Skeleton className="h-2 w-full rounded-md" />
            <Skeleton className="h-2 w-2 rounded-full" />
          </div>
        ))}
      </div>
    </div>

    <div className="pt-3 border-t border-slate-800">
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-9 flex-1 rounded-xl" />
        <Skeleton className="h-9 flex-1 rounded-xl" />
      </div>
    </div>
  </div>
);
