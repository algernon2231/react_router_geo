# Copilot / AI Agent Instructions — react_router_geo

This repository demonstrates React Router v6 nested routing with a geography theme (Continents → Countries → Details).

## Project Overview

- **Type:** React + Vite (JSX, no TypeScript). React 19 + React Router v6 + Redux Toolkit.
- **Entry:** `index.html` → `src/main.jsx` → `App.jsx`
- **Theme:** Multi-level routing: Continents list → ContinentDetail (countries) → CountryDetail
- **State Management:** Redux for ATM demo; local state via `useState` for UI

## Quick Commands

- `npm run dev` — Start Vite dev server (localhost:5173)
- `npm run build` — Production build
- `npm run preview` — Preview built app locally
- `npm run lint` — ESLint validation

## React Router v6 Nested Routes (Critical Pattern)

**App.jsx defines:**
```jsx
<Route path="/continents" element={<Continents/>}>
  <Route path=":continentId" element={<ContinentDetail/>}>
    <Route path="country/:countryId" element={<CountryDetail/>}/>
  </Route>
</Route>
```

**Key Rules:**
1. Child routes use **relative paths** (`:continentId`, NOT `/continents/:continentId`)
2. `useParams()` reads URL params by name: `const { continentId } = useParams()`
3. Links must match route structure:
   - From `Continents` → `ContinentDetail`: `<Link to={`/continents/${c}`}>`
   - From `ContinentDetail` → `CountryDetail`: `<Link to={`country/${countryName}`}>`

**Files to Reference:**
- `src/components/pages/Continents.jsx` — Maps continents to Link with absolute path
- `src/components/pages/ContinentDetail.jsx` — Reads `:continentId`, links to nested `country/:countryId`
- `src/components/pages/CountryDetail.jsx` — Reads both `:continentId` and `:countryId` params

## Redux Toolkit Patterns (Immer Mutations)

Reducers must **mutate state** or **return new state**, never both:
```jsx
// ✓ CORRECT: mutate draft only
withdraw50: (state) => {
  state.balance -= 50;
}

// ✗ WRONG: compute without mutating
state.balance - 50;  // just returns, doesn't change state
```

**Files:** `src/atmSlice.js`, `src/counterSlice.js` (reference for patterns)

## Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| `useParams` returns `undefined` | Route param name mismatch | Verify `:paramName` in route matches `useParams()` call |
| Link doesn't navigate | Missing `to` prop | Add `to={...}` with relative or absolute path |
| "No routes matched location '/'" | No root route handler | Add `<Route path="/" element={<Home/>}/>` or redirect |
| Redux balance unchanged after dispatch | Reducer computes instead of mutates | Change `state.balance - 50` → `state.balance -= 50` |
| `useState` not initializing | Bracket syntax instead of parens | Fix `useState['a','b']` → `useState(['a','b'])` |

## File Structure

- `src/App.jsx` — Main router (6 routes)
- `src/components/pages/` — Route-mapped components
  - `Continents.jsx` — Lists continents
  - `ContinentDetail.jsx` — Lists countries in continent
  - `CountryDetail.jsx` — Country details (if fetched)
  - `UserList.jsx`, `UserDetails.jsx` — User fetching from API
  - `Navbar.jsx`, `Welcome.jsx` — Navigation & landing
- `src/atmSlice.js` — Redux ATM state (balance, history, timestamps)
- `src/store.js` — Redux store config

## Conventions

- **File naming:** `.jsx` with PascalCase (e.g., `ContinentDetail.jsx`)
- **Exports:** All components are `export default`
- **Styling:** Global CSS in `src/` (e.g., `index.css`, `App.css`); inline styles acceptable for small components
- **No TypeScript:** Plain JSX/JS only
- **ESLint:** `no-unused-vars` allows uppercase/underscore identifiers

## Development Workflow

1. Start: `npm run dev`
2. Edit in `src/` (HMR auto-reloads)
3. Test navigation: Open `http://localhost:5173/continents/asia` etc.
4. Check syntax: `npm run lint`
5. Build & verify: `npm run build && npm run preview`

---

Reference: [React Router Docs](https://reactrouter.com/), [Redux Toolkit](https://redux-toolkit.js.org/) 
