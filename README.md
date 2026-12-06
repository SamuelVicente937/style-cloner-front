# Style-Cloner Web

React client for Style-Cloner: paste a website address, preview the design tokens extracted from it, copy them as CSS or JSON, and download them as a ZIP.

It talks to the API in the sibling repository [style-cloner-back](https://github.com/SamuelVicente937/style-cloner-back), which must be running.

## What you get

- **Palette:** each color with its semantic role (`primary`, `background`, `text`, …) and CSS variable name.
- **Typography:** font families, sizes and weights.
- **Output tabs:** `tokens.css` and `tokens.json`, with copy to clipboard.
- **Download:** `style-tokens.zip`. The link expires 15 minutes after the analysis.

Style-Cloner extracts a site's design tokens; it does not copy its HTML, layout, images or fonts. See the API README for the full scope.

## Requirements

- [Bun](https://bun.sh)
- The Style-Cloner API running locally (default `http://localhost:3000`)

## Setup

```bash
bun install
cp .env.example .env
bun run dev            # http://localhost:5173
```

| Variable       | Example                 | Description                                   |
| -------------- | ----------------------- | --------------------------------------------- |
| `VITE_API_URL` | `http://localhost:3000` | Base URL of the API. A trailing slash is ignored. |

The API only accepts requests from its `FRONTEND_URL` (default `http://localhost:5173`). If you run the client on another port, set the API's `FRONTEND_URL` to match.

### Running both apps

Start each app in its own terminal:

```bash
# terminal 1, in style-cloner-back
bun run start:dev

# terminal 2, in style-cloner-front
bun run dev
```

## Scripts

| Command              | What it does                         |
| -------------------- | ------------------------------------ |
| `bun run dev`        | Vite dev server                      |
| `bun run build`      | Typecheck and production build       |
| `bun run preview`    | Serve the production build           |
| `bun run test`       | Run tests once (Vitest + jsdom)      |
| `bun run test:watch` | Run tests in watch mode              |
| `bun run lint`       | Lint with oxlint                     |

## Project structure

```text
src/
  components/   UrlInput, PalettePreview, TypographyPreview, OutputTabs, DownloadButton
  hooks/        useAnalyze: calls POST /api/analyze and maps API errors
  lib/          tokens.ts: renders tokens.css / tokens.json identical to the API output
  pages/        Home
  types/        API response types
  config.ts     API_URL and resolveApiUrl
  test/         test setup and fixtures
```
