import React from "react";

export type SkeletonType = "user" | "cinema" | "movie";

interface SkeletonProps {
  type: SkeletonType;
  count?: number;
}

const SkeletonCard: React.FC<{ type: SkeletonType }> = ({ type }) => {
  if (type === "user" || type === "cinema") {
    return (
      <div className="glass-card p-5 border border-white/10 rounded-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div className="w-16 h-16 rounded-2xl border border-white/10 bg-white/5 animate-pulse flex-shrink-0" />
            <div className="w-12 h-6 rounded-full bg-white/5 animate-pulse" />
          </div>

          <div className="space-y-2">
            <div className="h-5 bg-white/5 rounded-lg animate-pulse w-3/4" />
            <div className="h-7 bg-white/5 rounded-full animate-pulse w-24" />
          </div>

          <div className="space-y-2 pt-2 border-t border-white/5">
            <div className="h-4 bg-white/5 rounded animate-pulse" />
            <div className="h-4 bg-white/5 rounded animate-pulse w-5/6" />
          </div>

          <div className="h-9 bg-white/5 rounded-2xl animate-pulse mt-2" />
        </div>
      </div>
    );
  }

  if (type === "movie") {
    return (
      <div className="glass-card p-5 border border-white/10 rounded-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-[120px] max-w-[160px] h-48 rounded-3xl border border-white/10 bg-white/5 animate-pulse" />
          <div className="flex-1 space-y-3">
            <div className="h-6 bg-white/5 rounded-full animate-pulse w-24" />
            <div className="h-6 bg-white/5 rounded-lg animate-pulse w-1/2" />
            <div className="space-y-2">
              <div className="h-4 bg-white/5 rounded animate-pulse" />
              <div className="h-4 bg-white/5 rounded animate-pulse w-5/6" />
            </div>
          </div>
          <div className="h-10 w-32 bg-white/5 rounded-2xl animate-pulse flex-shrink-0" />
        </div>

        <div className="mt-5 grid gap-3 grid-cols-2">
          <div className="h-9 bg-white/5 rounded-2xl animate-pulse" />
          <div className="h-9 bg-white/5 rounded-2xl animate-pulse" />
          <div className="h-9 bg-white/5 rounded-2xl animate-pulse" />
          <div className="h-9 bg-white/5 rounded-2xl animate-pulse" />
        </div>
      </div>
    );
  }

  return null;
};

export const Skeleton: React.FC<SkeletonProps> = ({ type, count = 4 }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {[...Array(count)].map((_, i) => (
        <SkeletonCard key={i} type={type} />
      ))}
    </div>
  );
};
