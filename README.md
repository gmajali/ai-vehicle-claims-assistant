# ai-vehicle-claims-assistant

Agent-facing **prototype** (ClaimAssist UI) for an AI-assisted vehicle damage claim flow: ID and license uploads, damage photos, mock AI assessment, editable repair breakdown, and settlement options. There is **no real backend**, OCR, or payments—everything runs in the browser.

## Prerequisites

- **[Node.js](https://nodejs.org/)** **20** or newer (LTS recommended; Vite 8 needs a current runtime)
- **[npm](https://docs.npmjs.com/cli/v10/commands/npm)** 10+ (ships with Node)

Check versions:

```bash
node -v
npm -v
```

## Run locally

From the project root (`claims.io`):

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the dev server**

   ```bash
   npm run dev
   ```

3. **Open the app** in your browser at the URL Vite prints (usually **http://localhost:5173**).

   Hot reload is enabled; edit files in `src/` and the page will refresh.

## Other commands

| Command        | Purpose                          |
| -------------- | -------------------------------- |
| `npm run build` | Typecheck + production build → `dist/` |
| `npm run preview` | Serve the production build locally (run `build` first) |
| `npm run lint`  | Run ESLint on the project        |

## Project layout (short)

- `src/App.tsx` — main flow and state
- `src/components/` — UI pieces (stepper, assessment, settlement, etc.)
- `public/demo-images/` — sample images for demos
- `genesis-DESIGN.md` — UI design tokens and patterns used in the app

## Troubleshooting

- **`npm install` errors** — Delete `node_modules` and `package-lock.json`, then run `npm install` again. Use Node 20+.
- **Port 5173 already in use** — Vite will suggest another port, or run `npm run dev -- --port 3000` (or any free port).
- **Blank styles or fonts** — The app loads fonts from Google Fonts and Fontshare; allow network access for the dev server if something blocks external requests.
