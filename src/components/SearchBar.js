import { forwardRef } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

const SearchBar = forwardRef(function SearchBar({ query, onChange, onClear, isLoading }, ref) {
  return (
    <div className="p-4 sm:p-5">
      <div role="search" className="flex items-center gap-3 rounded-2xl border border-ink-800/10 bg-slate-50/80 px-4 py-3.5 transition focus-within:border-brand-400 focus-within:bg-white focus-within:shadow-[0_0_0_5px_rgba(192,110,211,0.12)] dark:border-white/10 dark:bg-ink-900/60 dark:focus-within:bg-ink-900">
        {isLoading ? (
          <AiOutlineLoading3Quarters aria-hidden="true" className="animate-spin text-xl text-brand-500" />
        ) : (
          <FiSearch aria-hidden="true" className="text-xl text-brand-500" />
        )}

        <input
          ref={ref}
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && query && onClear()}
          placeholder="Searching is easier"
          aria-label="Search files and people"
          autoComplete="off"
          spellCheck="false"
          className="min-w-0 flex-1 bg-transparent text-lg font-semibold outline-none focus-visible:outline-none placeholder:font-medium placeholder:text-slate-400 [&::-webkit-search-cancel-button]:hidden"
        />

        {query ? (
          <button
            type="button"
            onClick={onClear}
            className="flex items-center gap-1 rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-600 shadow-sm ring-1 ring-ink-800/10 transition hover:text-brand-700 dark:bg-white/5 dark:ring-white/10 dark:text-slate-300 dark:hover:bg-white/10"
          >
            <FiX aria-hidden="true" /> Clear
          </button>
        ) : (
          <span className="hidden items-center gap-2 text-sm text-slate-500 sm:flex">
            <kbd className="rounded-lg border border-ink-800/10 bg-white px-2 py-0.5 font-sans text-xs font-semibold shadow-sm dark:border-white/10 dark:bg-white/5">S</kbd>
            quick access
          </span>
        )}
      </div>
    </div>
  );
});

export default SearchBar;
