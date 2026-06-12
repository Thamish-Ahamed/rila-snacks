export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-[32px] bg-white/95 p-6 shadow-sm">
      <div className="h-48 rounded-3xl bg-white/30" />
      <div className="mt-6 h-5 w-3/4 rounded-full bg-white/30" />
      <div className="mt-3 h-4 w-1/2 rounded-full bg-white/30" />
      <div className="mt-6 h-10 w-32 rounded-full bg-white/30" />
    </div>
  );
}
