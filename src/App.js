import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMoon, FiSearch, FiSun } from "react-icons/fi";

import data from "./data.json";
import SearchBar from "./components/SearchBar";
import Tabs from "./components/Tabs";
import FilterMenu from "./components/FilterMenu";
import ResultList from "./components/ResultList";
import useTheme from "./hooks/useTheme";

const TAB_TYPES = {
  files: ["file", "folder"],
  people: ["person"],
  chats: ["chat"],
  lists: ["list"],
};

/** Which filter toggle controls each item type. */
const FILTER_FOR_TYPE = { file: "files", folder: "files", person: "people", chat: "chats", list: "lists" };

const SEARCH_DELAY_MS = 450; // simulated network latency

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState({ files: true, people: true, chats: false, lists: false });
  const searchRef = useRef(null);
  const loadingTimer = useRef(0);

  /* Simulated API latency. The previous timer is always cancelled, so rapid
     typing can't leave a stale timeout that ends loading too early. */
  useEffect(() => () => clearTimeout(loadingTimer.current), []);

  const handleSearch = (value) => {
    setQuery(value);
    setActiveTab("all");
    clearTimeout(loadingTimer.current);
    if (value.trim()) {
      setIsLoading(true);
      loadingTimer.current = setTimeout(() => setIsLoading(false), SEARCH_DELAY_MS);
    } else {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (next) => {
    setFilters(next);
    if (activeTab !== "all" && !next[activeTab]) setActiveTab("all");
  };

  /* "S" (or "/") focuses the search box — the hint the UI always advertised. */
  useEffect(() => {
    const onKey = (event) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
      if (!typing && (event.key.toLowerCase() === "s" || event.key === "/") && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const { visible, counts } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = data.filter(
      (item) => filters[FILTER_FOR_TYPE[item.type]] !== false && (!q || item.name.toLowerCase().includes(q))
    );
    const countFor = (types) => base.filter((d) => types.includes(d.type)).length;
    return {
      visible: activeTab === "all" ? base : base.filter((d) => TAB_TYPES[activeTab].includes(d.type)),
      counts: {
        all: base.length,
        files: countFor(TAB_TYPES.files),
        people: countFor(TAB_TYPES.people),
        chats: countFor(TAB_TYPES.chats),
        lists: countFor(TAB_TYPES.lists),
      },
    };
  }, [query, filters, activeTab]);

  const suggestions = ["Dribbble", "Priya", "presentation", "Folder"];

  return (
    <div className="relative min-h-screen overflow-hidden px-4 pb-16 pt-6 sm:pt-8">
      <div aria-hidden="true" className="pointer-events-none fixed -left-40 -top-48 -z-10 h-[520px] w-[520px] animate-drift rounded-full bg-brand-300/30 blur-3xl dark:bg-brand-600/20" />
      <div aria-hidden="true" className="pointer-events-none fixed -bottom-56 -right-40 -z-10 h-[520px] w-[520px] animate-drift rounded-full bg-accent-300/25 blur-3xl [animation-delay:-9s] dark:bg-accent-600/15" />

      <nav className="mx-auto flex max-w-2xl items-center justify-between">
        <span className="flex items-center gap-2.5 font-display text-[1.05rem] font-extrabold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-[0_8px_18px_-8px_rgba(31,138,149,0.8)]">
            <FiSearch size={17} strokeWidth={2.6} aria-hidden="true" />
          </span>
          Search UI
        </span>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          className="grid h-10 w-10 place-items-center rounded-full border border-ink-800/10 bg-white text-ink-800 shadow-soft transition hover:scale-105 dark:border-white/10 dark:bg-ink-800 dark:text-slate-200"
        >
          {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>
      </nav>

      <header className="mx-auto mt-10 max-w-2xl animate-fade-up text-center sm:mt-14">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-3 py-1 text-xs font-semibold text-brand-700 backdrop-blur dark:border-brand-400/20 dark:bg-white/5 dark:text-brand-300">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-500" /> Instant search
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Find anything,{" "}
          <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">instantly.</span>
          <span className="sr-only"> Search files and people</span>
        </h1>
        <p className="mx-auto mt-3 max-w-md text-slate-500 dark:text-slate-400">
          Files, folders, people and chats in one place, with live highlighting as you type.
        </p>
      </header>

      <main className="mx-auto mt-8 w-full max-w-2xl animate-fade-up rounded-[28px] border border-white bg-white/90 shadow-lift backdrop-blur [animation-delay:80ms] dark:border-white/10 dark:bg-ink-800/90 dark:shadow-black/50">
        <SearchBar
          ref={searchRef}
          query={query}
          onChange={handleSearch}
          onClear={() => handleSearch("")}
          isLoading={isLoading}
        />

        {!query && (
          <div className="-mt-2 flex flex-wrap items-center gap-2 px-6 pb-4 text-xs">
            <span className="text-slate-400">Try</span>
            {suggestions.map((s, i) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  handleSearch(s);
                  searchRef.current?.focus();
                }}
                className={`${i > 2 ? "hidden sm:inline-block" : ""} rounded-full border border-brand-100 bg-brand-50 px-3 py-1 font-semibold text-brand-700 transition hover:-translate-y-0.5 hover:border-brand-300 dark:border-white/10 dark:bg-white/5 dark:text-brand-300`}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence initial={false}>
          <motion.div
            key="results"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3 }}
          >
            <Tabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              counts={counts}
              filters={filters}
              filterMenu={
                <FilterMenu
                  filters={filters}
                  setFilters={handleFilterChange}
                  open={settingsOpen}
                  setOpen={setSettingsOpen}
                />
              }
            />
            <p className="sr-only" role="status" aria-live="polite">
              {isLoading ? "Searching…" : `${visible.length} result${visible.length === 1 ? "" : "s"}`}
            </p>
            <ResultList data={visible} query={query} settingsOpen={settingsOpen} isLoading={isLoading} />
          </motion.div>
        </AnimatePresence>

        <div className="hidden items-center gap-5 border-t border-ink-800/5 px-6 py-3 text-xs text-slate-400 sm:flex dark:border-white/5">
          {[["S", "focus search"], ["Esc", "clear"], ["← →", "switch tabs"]].map(([k, l]) => (
            <span key={k} className="flex items-center gap-1.5">
              <kbd className="rounded-md border border-ink-800/10 bg-slate-50 px-1.5 py-0.5 font-sans font-semibold text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">{k}</kbd>
              {l}
            </span>
          ))}
        </div>
      </main>
    </div>
  );
}
