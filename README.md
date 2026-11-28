# DEYAM — A Little World Made Just for You 💗

A scrapbook-style birthday experience for Divya / DEYAM, built with React, Vite, TypeScript, Tailwind CSS, Framer Motion and Lucide React.

## Run locally

1. Install Node.js 20 LTS or newer.
2. Open this project folder in VS Code.
3. In the terminal run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (normally `http://localhost:5173`).

Production checks:

```bash
npm run typecheck
npm run build
npm run preview
```

## Add your photographs

Replace the SVG placeholders in `public/images/` with your own photographs. Easiest method:
- Keep the same filenames (`memory-01.svg` etc.) only if you keep the SVG format.
- Recommended: copy your photos into `public/images/` as `.jpg` or `.webp`, then update the matching `src` in `src/data/photos.ts`.
- Update the final image path in `src/App.tsx` (`/images/final-photo.svg`) to your chosen image.
- Use landscape or portrait originals; gallery cards crop with `object-fit: cover`. The full-screen viewer shows the full image.

All 20 photo cards, captions, and memory labels are configured in `src/data/photos.ts`.
All six letters are in `src/data/letters.ts`.
All 100 reasons are in `src/data/reasons.ts`.
Main names, date, friendship notes and final message are in `src/data/content.ts`.

## Music

The music toggle is intentionally a visual on/off control and does not autoplay or request microphone permissions. To add a song, place a licensed audio file in `public/audio/` and wire it to an `HTMLAudioElement` in `src/App.tsx`. Browser autoplay restrictions mean playback should start only from the user's click.

## Notes

- The bundled SVGs are intentional, local placeholders; no external/broken photo URLs are used.
- `prefers-reduced-motion` is respected in CSS.
- Gallery images are lazy-loaded.
- Replace sample letter/reason wording with personal inside jokes and real memories before sharing.
