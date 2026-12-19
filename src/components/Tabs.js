import { useRef } from "react";
import { motion } from "framer-motion";
import { FiGrid, FiFile, FiUsers, FiMessageSquare, FiList } from "react-icons/fi";

const ALL_TABS = [
  { id: "all", label: "All", icon: FiGrid, alwaysShow: true },
  { id: "files", label: "Files", icon: FiFile },
  { id: "people", label: "People", icon: FiUsers },
  { id: "chats", label: "Chats", icon: FiMessageSquare },
  { id: "lists", label: "Lists", icon: FiList },
];

export default function Tabs({ activeTab, setActiveTab, counts, filterMenu, filters }) {
  const listRef = useRef(null);
  const tabs = ALL_TABS.filter((tab) => tab.alwaysShow || filters[tab.id]);

  /* Roving arrow-key navigation, as the ARIA tabs pattern expects. */
  const onKeyDown = (event) => {
    const index = tabs.findIndex((t) => t.id === activeTab);
    const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const next = tabs[(index + move + tabs.length) % tabs.length];
    setActiveTab(next.id);
    listRef.current?.querySelector(`#tab-${next.id}`)?.focus();
  };

  return (
    <div className="flex items-center justify-between gap-3 border-b border-ink-800/5 px-4 pb-3 text-sm sm:px-5 dark:border-white/5">
      <div ref={listRef} role="tablist" aria-label="Result types" onKeyDown={onKeyDown} className="flex min-w-0 gap-1 overflow-x-auto rounded-2xl bg-slate-100/80 p-1 dark:bg-white/5">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              className={`group relative flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-2 font-semibold sm:px-3 transition-colors ${
                active ? "text-brand-700 dark:text-brand-200" : "text-slate-500 hover:text-ink-800 dark:hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="tab-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-xl bg-white shadow-sm dark:bg-ink-700"
                />
              )}
              <tab.icon size={15} aria-hidden="true" className="relative hidden sm:block" />
              <span className="relative">{tab.label}</span>
              <span
                className={`relative rounded-md px-1.5 text-[11px] font-bold ${
                  active ? "bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-200" : "bg-slate-200/70 text-slate-500 dark:bg-white/10 dark:text-slate-300"
                }`}
              >
                {counts[tab.id]}
              </span>
            </button>
          );
        })}
      </div>
      {filterMenu}
    </div>
  );
}
