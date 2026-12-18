export default function ShimmerLoader() {
  return (
    <div className="animate-pulse divide-y divide-slate-100 dark:divide-white/5" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-4 p-5">
          <div className="h-10 w-10 rounded-xl bg-slate-200 dark:bg-white/10" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-white/10" />
            <div className="h-3 w-1/2 rounded bg-slate-200 dark:bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}
