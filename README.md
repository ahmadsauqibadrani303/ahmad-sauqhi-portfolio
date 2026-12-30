# Ahmad Sauqhi Badrani — Analog Vinyl Portfolio

Interactive developer & AI portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Lucide Icons**, inspired by an atmospheric analog vinyl aesthetic.

## Features
- **Interactive Sliding Vinyl Stage** (`Cover` ↔ `About Me`) with Sauqhi transparent portrait cutout (`/docs/sauqhi-cutout.png`), blend presets (`PNG Cutout`, `Mist Blend`, `Silhouette`), fade depth toggle, and subtle Web Audio synth chords.
- **Side A · Tracklist & Liner Notes** for selected technical works (SAFRONS WebGIS, Autonomous Labyrinth Robot, Network SIR Simulation, PIMPI BPC) with case-study modal.
- **Side C · Gatefold Field Documentation** with category filters, multi-photo thumbnails, structured *"What I Did"* checklists, and keyboard-navigable lightbox modal.
- **Sleeve Credits & Skills** with cropped organization logos and instant email copy + `.docx` CV download.

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Updating Content
- Edit all portfolio data, tracklist items, and documentation entries in [`src/data/portfolioData.ts`](src/data/portfolioData.ts).
- Add or swap photos in `public/docs/`.
