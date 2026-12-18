# Search UI

An animated instant-search interface with result-type tabs, match highlighting, loading skeletons and dark mode — built with **React, Tailwind CSS and Framer Motion**.

**Live demo:** https://search-animation-app.netlify.app/

![Search UI in dark mode](docs/screenshot.png)

## Features

- Instant filtering across files, folders and people, with **match highlighting**
- Tabs with live result counts and **arrow-key navigation** (ARIA tabs pattern)
- Settings menu to choose which result types are searched; closes on `Esc` / outside click
- Skeleton loading state with simulated network latency (timers are always cancelled, so rapid typing can't race)
- Press **`S`** (or `/`) anywhere to focus the search box; `Esc` clears it
- Hover actions (copy link / open) are also revealed on **keyboard focus**
- Dark / light theme that follows the system and remembers your choice

## Getting started

```bash
npm install
npm start       # dev server
npm test        # unit + component tests
npm run build   # production build
```

## Project structure

```
src/
  App.js                 state, filtering (memoised) and layout
  components/            SearchBar, Tabs, FilterMenu, ResultList, ResultItem, ShimmerLoader
  hooks/useTheme.js      persisted light/dark theme
  utils/highlight.js     regex-safe query highlighting (+ tests)
```

## What changed from v1

- **Fixed a crash:** typing `(` or `[` threw an invalid-RegExp error because the query was used unescaped
- **Fixed a broken install:** `react-icons` was imported but missing from `package.json`
- Fixed stacking `setTimeout` loaders and index-based React keys
- Implemented the "S quick access" shortcut the UI advertised but never wired up
- Accessibility: roles/labels for the search box, tabs and switches, keyboard-reachable actions, live result count
- Removed leftover CRA boilerplate (`App.css`, logo styles, `console.log`) and the placeholder page title

## Tech

React 19 · Tailwind CSS 3 · Framer Motion · react-icons · Jest + Testing Library

## Author

[Neelima Akkiraju](https://github.com/neelimaakkiraju)
