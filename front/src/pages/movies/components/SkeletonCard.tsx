export const SkeletonCard = () => (
  <div className="rounded-2xl overflow-hidden border border-white/6 animate-pulse">
    <div className="aspect-[2/3] bg-[#1a1a2e]" />
    <div className="bg-[#111827] px-3 py-2.5 space-y-2">
      <div className="h-3 bg-white/6 rounded-full w-3/4" />
      <div className="h-2.5 bg-white/4 rounded-full w-1/2" />
    </div>
  </div>
);
