import { useState } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiFile, FiFilm, FiFolder, FiImage, FiLink } from "react-icons/fi";

import { splitByQuery } from "../utils/highlight";

/* Demo data has no real URLs, so actions point at a placeholder. */
const DEMO_URL = "https://example.com/not-found";

const STATUS_STYLES = [
  [/active now/i, "bg-green-400"],
  [/active|away|idle/i, "bg-yellow-400"],
  [/unactivated|inactive|offline/i, "bg-red-400"],
];

const statusColor = (status = "") => STATUS_STYLES.find(([re]) => re.test(status))?.[1] ?? "bg-slate-300";

function FileGlyph({ name }) {
  if (/\.(jpe?g|png|gif)$/i.test(name)) return <FiImage aria-hidden="true" />;
  if (/\.(mp4|avi|mov)$/i.test(name)) return <FiFilm aria-hidden="true" />;
  return <FiFile aria-hidden="true" />;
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
      className={`group relative flex items-center gap-3 p-5 ${settingsOpen ? "" : "hover:bg-slate-50 focus-within:bg-slate-50 dark:hover:bg-white/5 dark:focus-within:bg-white/5"}`}
    >
      {item.type === "person" ? (
        <span className="relative block h-10 w-10 shrink-0">
          <img src={item.avatar} alt="" width="40" height="40" loading="lazy" className="h-10 w-10 rounded-xl object-cover" />
          <span
            title={item.status}
            className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-slate-900 ${statusColor(item.status)}`}
          />
        </span>
      ) : (
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-lg text-slate-500 dark:bg-white/10 dark:text-slate-300">
          {item.type === "folder" ? <FiFolder aria-hidden="true" /> : <FileGlyph name={item.name} />}
        </span>
      )}

      <div className="min-w-0">
        <div className="truncate font-medium">
          {splitByQuery(item.name, query).map((part, i) =>
            part.match ? (
              <mark key={i} className="rounded bg-amber-200 px-0.5 text-slate-900">
                {part.text}
              </mark>
            ) : (
              part.text
            )
          )}
        </div>
        <div className="truncate text-xs text-slate-500">{item.status || item.details}</div>
      </div>

      {/* Actions appear on hover AND keyboard focus (they used to be hover-only). */}
      {!settingsOpen && (
        <div className="absolute right-4 flex items-center gap-2 opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
          <span className="relative">
            <button
              type="button"
              onClick={copy}
              aria-label={`Copy link to ${item.name}`}
              className="rounded-full border border-slate-200 bg-white p-1.5 text-slate-500 shadow transition hover:text-slate-900 dark:border-white/10 dark:bg-slate-800 dark:hover:text-white"
            >
              <FiLink className="h-4 w-4" aria-hidden="true" />
            </button>
            {copied && (
              <span role="status" className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-900 px-3 py-1 text-xs text-white shadow dark:bg-white dark:text-slate-900">
                Link copied!
              </span>
            )}
          </span>
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${item.name} in a new tab`}
            className="rounded-full border border-slate-200 bg-white p-1.5 text-slate-500 shadow transition hover:text-slate-900 dark:border-white/10 dark:bg-slate-800 dark:hover:text-white"
          >
            <FiExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </motion.li>
  );
}
