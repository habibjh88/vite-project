# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Purpose

This is a **learning sandbox** for building React components. The goal is to recreate components from a sibling WordPress plugin (`../food-menu-pro/`) in isolation — without WooCommerce data or backend coupling — to understand how the React patterns work. Components use mock data and local state only.

When the user references source files like `../food-menu-pro/src/js/.../SomeFile.js#Lxx-yy`, that is the *original* implementation to learn from. Recreate it here in a stripped-down form that demonstrates the state-management pattern, not the production data fetching.

## Commands

```bash
npm run dev      # Start Vite dev server with HMR
npm run build    # Production build (use to verify a change compiles)
npm run lint     # ESLint
npm run preview  # Preview production build
```

There is no test runner configured.

## Stack & Conventions

- **React 19** + **Vite 8** + **JSX** (no TypeScript — `tsx: false` in `components.json`)
- **Tailwind CSS v4** via `@tailwindcss/vite` plugin (no `tailwind.config.js` — config lives in `src/index.css`)
- **shadcn/ui** with the `base-nova` style and `neutral` base color, built on **`@base-ui/react`** primitives (not Radix). When adding new shadcn components, use `npx shadcn@latest add <name>`.
- **lucide-react** for icons
- **React Router v7** (`react-router-dom`) with `BrowserRouter` in `src/App.jsx`
- **`@/` path alias** → `src/` (configured in both `vite.config.js` and `jsconfig.json`)

**Always use shadcn components and Tailwind utility classes for new UI.** Do not write inline styles or plain HTML elements when a shadcn equivalent exists (`Button`, `Card`, `Table`, `Input`, etc.).

## Architecture

The app is a single-page component playground:

- `src/App.jsx` — `BrowserRouter` with one route per component demo. Add new routes here.
- `src/pages/Home.jsx` — Renders a list of available component demos as shadcn `Card`s linking to each route. To register a new demo, add an entry to the `components` array here.
- `src/components/<FeatureName>/` — **Each feature/demo lives in its own folder.** A feature is composed of multiple small components (parent + children) that are co-located. Example: `src/components/OrderItems/` contains `OrderItems.jsx` (parent, owns state), `OrderItemRow.jsx`, and `OrderSummary.jsx`.
- `src/components/ui/` — shadcn primitives. Do not edit by hand; regenerate via the shadcn CLI.
- `src/lib/utils.js` — `cn()` helper for merging Tailwind classes.

### Standard component pattern

The parent component owns all state and defines handlers. Child components are presentational — they receive data and callbacks via props and never hold their own state. Derived values (subtotals, totals) are computed inline during render from the source-of-truth state, not stored separately.

### Uncontrolled-input + key trick

Editable inputs in tables use `defaultValue` (uncontrolled) with `onBlur` to commit changes — this avoids re-rendering on every keystroke. To force the input to pick up the new value after the parent state updates, the `key` prop embeds the current value:

```jsx
<Input
  key={`qty-${item.item_id}-${item.quantity}`}
  defaultValue={item.quantity}
  onBlur={(e) => onUpdateQty(item.item_id, parseInt(e.target.value))}
/>
```

When the value changes, the key changes, React unmounts and remounts the input with the fresh `defaultValue`. Preserve this pattern when porting similar inputs from `food-menu-pro`.

## Adding a new component demo

1. Create `src/components/<FeatureName>/<FeatureName>.jsx` (and any sub-components in the same folder).
2. Add a `<Route>` for it in `src/App.jsx`.
3. Add an entry to the `components` array in `src/pages/Home.jsx`.
4. Run `npm run build` to verify it compiles.
