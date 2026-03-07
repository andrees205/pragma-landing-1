# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server with HMR
npm run build     # Production build (output: dist/)
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

No test runner is configured.

## Stack

- **React 19** + **Vite 7** (using `@vitejs/plugin-react` with Babel)
- Plain JavaScript (`.jsx`), no TypeScript
- ESLint 9 flat config (`eslint.config.js`) — covers `.js` and `.jsx` files, enforces react-hooks rules

## Architecture

This project is in early development — currently the default Vite + React scaffold. Entry point is `src/main.jsx` → `src/App.jsx`.

A Pencil design file (`diseño.pen`) is tracked in the repo for UI reference. Use the Pencil MCP tools to read or modify it.
