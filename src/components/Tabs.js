import { useRef } from "react";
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
    <div className="flex items-center justify-between border-b border-slate-200 px-4 text-sm dark:border-white/10">
      <div ref={listRef} role="tablist" aria-label="Result types" onKeyDown={onKeyDown} className="flex gap-6 overflow-x-auto">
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
              className={`group relative flex shrink-0 items-center gap-1.5 py-3 transition-colors ${
                active
                  ? "font-semibold text-slate-900 dark:text-white"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <tab.icon size={16} aria-hidden="true" />
              <span>{tab.label}</span>
              <span className="rounded-md bg-slate-100 px-2 text-xs font-semibold text-slate-500 dark:bg-white/10 dark:text-slate-300">
                {counts[tab.id]}
              </span>
              {active && <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-indigo-500" />}
            </button>
          );
        })}
      </div>
      {filterMenu}
    </div>
  );
}
