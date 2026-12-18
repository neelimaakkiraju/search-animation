import { forwardRef } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

const SearchBar = forwardRef(function SearchBar({ query, onChange, onClear, isLoading }, ref) {
  return (
    <div className="px-5 py-6">
      <div role="search" className="flex items-center gap-3">
        {isLoading ? (
          <AiOutlineLoading3Quarters aria-hidden="true" className="animate-spin text-2xl text-indigo-500" />
        ) : (
          <FiSearch aria-hidden="true" className="text-2xl text-slate-400" />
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
          className="min-w-0 flex-1 bg-transparent text-xl font-semibold outline-none placeholder:text-slate-400 [&::-webkit-search-cancel-button]:hidden"
        />

        {query ? (
          <button
            type="button"
            onClick={onClear}
            className="flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
          >
            <FiX aria-hidden="true" /> Clear
          </button>
        ) : (
          <span className="hidden items-center gap-2 text-sm text-slate-500 sm:flex">
            <kbd className="rounded-lg border border-slate-300 px-2 py-0.5 font-sans text-xs dark:border-slate-600">S</kbd>
            quick access
          </span>
        )}
      </div>
    </div>
  );
});

export default SearchBar;
