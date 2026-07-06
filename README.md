# SpecMatch

SpecMatch helps tender engineers compare vendor offers against technical specifications, clause by clause, with every conclusion traceable back to a cited page and quote in the source document.

## What it does

- **Structured comparison** — upload a specification and one or more vendor offers, and review them side by side as individual requirements rather than raw pages of text.
- **Traceable verdicts** — every requirement is marked as complies, superior, deviates, not stated, assertion only, needs review, or not applicable. Nothing is inferred without a citation back to the source document.
- **Evidence on demand** — click any verdict to see the exact clause and quoted text it was decided from, instead of taking a conclusion on faith.
- **Vendor reports and exports** — generate a shareable compliance report per vendor, and export results to PDF, Excel, or JSON.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) with React and TypeScript
- Tailwind CSS for styling
- Recharts for charts
- react-pdf / @react-pdf/renderer and ExcelJS for document rendering and exports

## Getting started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The app auto-reloads as you edit files under `src/`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the app for production |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the codebase |
| `npm run gen:exports` | Regenerate the demo export fixtures |

## Project structure

```
src/
  app/            Routes (App Router), grouped by area: home, vendors, projects, reports, exports, settings
  components/     UI building blocks — app shell, workspace, evidence, report, and shared primitives
  data/           Demo fixtures used in the sample walkthrough
  lib/            Shared utilities and app state
public/
  demo-docs/      Sample vendor offer and specification documents
  demo-exports/   Sample generated reports (PDF, Excel, JSON)
```

## Status

This is an early-stage demo build. Authentication is currently a placeholder, and data is backed by local fixtures rather than a production database.
