import { useEffect, useRef } from "react";
import { FiSettings, FiFile, FiUsers, FiMessageSquare, FiList } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const OPTIONS = [
  { key: "files", label: "Files", icon: FiFile },
  { key: "people", label: "People", icon: FiUsers },
  { key: "chats", label: "Chats", icon: FiMessageSquare },
  { key: "lists", label: "Lists", icon: FiList },
];

export default function FilterMenu({ filters, setFilters, open, setOpen }) {
  const rootRef = useRef(null);

  /* Close on outside click and Escape. */
  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => !rootRef.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Choose result types"
        aria-haspopup="true"
        aria-expanded={open}
        className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white"
      >
        <FiSettings size={18} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 z-50 mt-2 w-48 rounded-2xl border border-slate-200 bg-white p-2 text-sm shadow-xl dark:border-white/10 dark:bg-slate-800"
          >
            {OPTIONS.map(({ key, label, icon: Icon }) => (
              <label key={key} className="flex cursor-pointer items-center justify-between rounded-xl px-2 py-2 hover:bg-slate-50 dark:hover:bg-white/5">
                <span className="flex items-center gap-2">
                  <Icon size={16} aria-hidden="true" className="text-slate-500" />
                  {label}
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  checked={filters[key]}
                  onChange={() => setFilters({ ...filters, [key]: !filters[key] })}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="relative h-5 w-9 rounded-full bg-slate-300 transition-colors peer-checked:bg-indigo-500 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-400 peer-focus-visible:ring-offset-2 after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-4 dark:bg-slate-600"
                />
              </label>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
