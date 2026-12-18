import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMoon, FiSun } from "react-icons/fi";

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

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        className="fixed right-4 top-4 z-50 grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm backdrop-blur transition hover:scale-105 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200"
      >
        {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
      </button>

      <main className="w-full max-w-xl rounded-3xl border border-white/60 bg-white shadow-xl shadow-indigo-900/5 dark:border-white/10 dark:bg-slate-900 dark:shadow-black/40">
        <h1 className="sr-only">Search files and people</h1>
        <SearchBar
          ref={searchRef}
          query={query}
          onChange={handleSearch}
          onClear={() => handleSearch("")}
          isLoading={isLoading}
        />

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
      </main>
    </div>
  );
}
