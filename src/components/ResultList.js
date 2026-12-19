import ResultItem from "./ResultItem";
import ShimmerLoader from "./ShimmerLoader";

export default function ResultList({ data, query, settingsOpen, isLoading }) {
  if (isLoading) return <ShimmerLoader />;

  if (!data.length) {
    return (
      <div className="px-6 py-12 text-center">
        <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-xl text-white shadow-soft" aria-hidden="true">?</span>
        <p className="font-display font-bold">No results{query.trim() ? ` for “${query.trim()}”` : ""}</p>
        <p className="mt-1 text-sm text-slate-500">Try another keyword, or enable more result types in settings.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-1 p-2 sm:p-3">
      {data.map((item) => (
        <ResultItem key={`${item.type}-${item.name}`} item={item} query={query} settingsOpen={settingsOpen} />
      ))}
    </ul>
  );
}
