import ResultItem from "./ResultItem";
import ShimmerLoader from "./ShimmerLoader";

export default function ResultList({ data, query, settingsOpen, isLoading }) {
  if (isLoading) return <ShimmerLoader />;

  if (!data.length) {
    return (
      <div className="px-6 py-12 text-center">
        <p className="font-semibold">No results{query.trim() ? ` for “${query.trim()}”` : ""}</p>
        <p className="mt-1 text-sm text-slate-500">Try another keyword, or enable more result types in settings.</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-slate-100 dark:divide-white/5">
      {data.map((item) => (
        <ResultItem key={`${item.type}-${item.name}`} item={item} query={query} settingsOpen={settingsOpen} />
      ))}
    </ul>
  );
}
