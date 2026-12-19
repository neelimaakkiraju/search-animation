import { useState } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiFile, FiFilm, FiFolder, FiImage, FiLink } from "react-icons/fi";

import { splitByQuery } from "../utils/highlight";

/* Demo data has no real URLs, so actions point at a placeholder. */
const DEMO_URL = "https://example.com/not-found";

const STATUS_STYLES = [
  [/active now/i, "bg-emerald-400"],
  [/active|away|idle/i, "bg-yellow-400"],
  [/unactivated|inactive|offline/i, "bg-red-400"],
];

const statusColor = (status = "") => STATUS_STYLES.find(([re]) => re.test(status))?.[1] ?? "bg-slate-300";

/* Each kind of item gets its own tinted tile so results scan at a glance. */
function glyphFor(item) {
  if (item.type === "folder") return [FiFolder, "bg-accent-100 text-accent-600 dark:bg-accent-500/15 dark:text-accent-300"];
  if (/\.(jpe?g|png|gif)$/i.test(item.name)) return [FiImage, "bg-amber-100 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300"];
  if (/\.(mp4|avi|mov)$/i.test(item.name)) return [FiFilm, "bg-rose-100 text-rose-500 dark:bg-rose-400/15 dark:text-rose-300"];
  return [FiFile, "bg-brand-100 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300"];
}

export default function ResultItem({ item, query, settingsOpen }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(DEMO_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      /* clipboard blocked — nothing to do */
    }
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={`group relative flex items-center gap-3.5 rounded-2xl p-3 transition-colors ${settingsOpen ? "" : "hover:bg-brand-50/70 focus-within:bg-brand-50/70 dark:hover:bg-white/5 dark:focus-within:bg-white/5"}`}
    >
      {item.type === "person" ? (
        <span className="relative block h-11 w-11 shrink-0">
          <img src={item.avatar} alt="" width="40" height="40" loading="lazy" className="h-11 w-11 rounded-2xl object-cover" />
          <span
            title={item.status}
            className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-ink-800 ${statusColor(item.status)}`}
          />
        </span>
      ) : (
        (() => {
          const [Glyph, tone] = glyphFor(item);
          return (
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-lg ${tone}`}>
              <Glyph aria-hidden="true" />
            </span>
          );
        })()
      )}

      <div className="min-w-0">
        <div className="truncate font-semibold">
          {splitByQuery(item.name, query).map((part, i) =>
            part.match ? (
              <mark key={i} className="rounded bg-brand-100 text-brand-800 dark:bg-brand-400/25 dark:text-brand-100">
                {part.text}
              </mark>
            ) : (
              part.text
            )
          )}
        </div>
        <div className="truncate text-xs text-slate-500 dark:text-slate-400">{item.status || item.details}</div>
      </div>

      {/* Actions appear on hover AND keyboard focus (they used to be hover-only). */}
      {!settingsOpen && (
        <div className="absolute right-4 flex items-center gap-2 opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
          <span className="relative">
            <button
              type="button"
              onClick={copy}
              aria-label={`Copy link to ${item.name}`}
              className="rounded-full border border-ink-800/10 bg-white p-2 text-slate-500 shadow-sm transition hover:text-brand-700 dark:border-white/10 dark:bg-ink-700 dark:hover:text-white"
            >
              <FiLink className="h-4 w-4" aria-hidden="true" />
            </button>
            {copied && (
              <span role="status" className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink-800 px-3 py-1 text-xs text-white shadow dark:bg-white dark:text-ink-800">
                Link copied!
              </span>
            )}
          </span>
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${item.name} in a new tab`}
            className="rounded-full border border-ink-800/10 bg-white p-2 text-slate-500 shadow-sm transition hover:text-brand-700 dark:border-white/10 dark:bg-ink-700 dark:hover:text-white"
          >
            <FiExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </motion.li>
  );
}
