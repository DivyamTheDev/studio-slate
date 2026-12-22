# Studio Slate — The Moond Devs

A sleek, zero-setup release tracker built for **The Moond Devs** — tracking upcoming and past films and music drops across the studio.

## Highlights

- **Three studio views:** Gallery (cover-first grid), List (editorial rows + mobile cards), and drag-and-drop **Board** (5-stage pipeline).
- **Fast filtering & search:** Filter by type (`Film` / `Music`), stage (`Concept`, `In Production`, `Final Cut / Mix`, `Scheduled`, `Released`), live search, and 5 sort orders.
- **Release detail drawer:** Interactive production checklist with progress tracking, copyable formatted credits, copyable/openable links & assets, studio notes, and inline delete with Undo toast.
- **Full CRUD & local persistence:** Create, edit, and delete releases with preset artwork, custom URLs, or local image uploads—saved automatically in `localStorage`.
- **Keyboard shortcuts:** `/` search · `N` new release · `1` List · `2` Board · `3` Gallery · `Esc` close overlays.
- **Export & reset:** One-click JSON slate export and restore sample slate from the header menu.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel)

No environment variables are required. Vercel auto-detects Vite (`npm run build` → `dist`).
