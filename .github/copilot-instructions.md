<!-- .github/copilot-instructions.md -->
# Copilot / AI agent instructions — ngay1 (React + Vite)

This file contains concise, actionable guidance for AI coding agents working on this repository.

- Project type: small React app scaffolded for Vite (JSX, not TypeScript). Uses React 19 + `@vitejs/plugin-react`.
- Primary entry: `index.html` -> `/src/main.jsx` -> `App.jsx`.

Quick commands (from `package.json`):
- Start dev server: `npm run dev` (runs `vite`).
- Build production: `npm run build` (runs `vite build`).
- Preview build: `npm run preview`.
- Lint: `npm run lint` (runs `eslint .`).

Key files to reference for patterns and conventions:
- `src/main.jsx` — mounts app with `createRoot` and `StrictMode`.
- `src/App.jsx` — main UI; uses functional components and `useState`. Example drag-and-drop pattern:
  - On drag start: `e.dataTransfer.setData('text/plain', item.id)`
  - Drop handler passed to `Trash` is `onDropToTrash` which filters `items` by id.
- `src/components/Trash.jsx` — component boundary for the drop target (currently minimal). Use this file for implementing drop handlers or UI for deleted items.
- `vite.config.js` — vite config with `@vitejs/plugin-react` plugin.
- `eslint.config.js` — project linting rules. Note: `no-unused-vars` is enabled but allows identifiers starting with an uppercase letter or underscore: `['error', { varsIgnorePattern: '^[A-Z_]' }]`.

Project-specific conventions and notes (do not invent these):
- File naming: JSX components use `.jsx` and PascalCase filenames (e.g., `Trash.jsx`).
- No TypeScript runtime: devDependencies include `@types/*` but codebase is plain JSX/JS. Avoid adding TS-specific changes unless migrating whole repo.
- Styling: global CSS files live under `src/` (e.g., `index.css`, `App.css`). Small components use inline styles in `App.jsx` for examples.
- No tests present. Do not assume a test runner; adding tests is acceptable but flag as an explicit change.

Integration points / dependencies:
- HTTP library: `axios` is included as a dependency but not currently used in the sample components — safe to add requests that follow small-scope usage.
- Build tool: Vite — prefer Vite-compatible code (ES modules, `type: module` in `package.json`).

What to change and how to validate:
- When editing JSX, preserve existing export defaults (components are `export default`).
- Run `npm run dev` after changes to verify HMR and runtime behavior. For production checks, run `npm run build` and `npm run preview`.
- Run `npm run lint` to catch lint rule violations; respect the project's ESLint config rather than adding new global rules silently.

Concrete examples to reference when implementing features:
- To remove an item on drop (pattern used in `App.jsx`):
  - Drag: `draggable` attribute on the item + `onDragStart={e => e.dataTransfer.setData('text/plain', item.id)}`
  - Drop: `Trash` should read `e.dataTransfer.getData('text/plain')` and call the passed `onDropItem(id)` prop.
- Component wiring: `App.jsx` passes `onDropItem={onDropToTrash}` to `Trash` — follow this prop-driven pattern for parent-child interactions.

Do not perform (unless requested):
- Massive refactors (e.g., convert to TypeScript) without user approval.
- Introduce new global lint rules or CI config without documenting the rationale and run instructions.

If you need more context or permission to make larger changes (tests, TS migration, CI), ask the repo owner for scope and preferred tooling.

---
Please review this file and tell me if you'd like additional examples (e.g., a sample drop handler implementation in `Trash.jsx`, or small unit test examples). 
