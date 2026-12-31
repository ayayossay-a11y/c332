# Girlfriend Day — Digital Greeting Card

An animated greeting card built with Vite + React + Tailwind CSS + Framer Motion.

## Setup

```bash
npm install
npm run dev
```

## Flow

1. A New Year countdown keeps the surprise closed until **1/1/2027 at 12:00 AM local time**.
2. Click the envelope to open the card and start the song.
3. **GreetingHero** — dark mauve hero with the recipient's name and an "I LOVE U" button.
4. **Letter** — vintage lace-bordered letter.
5. **PhotoCollage** — scattered polaroid grid, with a "Read it again" button that loops back to the top.

## Where to drop your own assets

All placeholders live under `public/assets` and `public/videos` and are referenced by absolute path
(e.g. `/assets/photo1.jpg`) so you can just add files with matching names — no code changes needed
unless you rename something.

| File | Used in | Notes |
|---|---|---|
| `public/assets/envelope-body.png` | LandingEnvelope | envelope pocket illustration |
| `public/assets/envelope-flap.png` | LandingEnvelope | flap + wax seal, layered separately so it can rotate open |
| `public/assets/envelope-open.png` | GreetingHero | open envelope behind the polaroids |
| `public/assets/floral-border-left.png` | GreetingHero, Letter, PhotoCollage | tall vertical floral illustration |
| `public/assets/floral-border-right.png` | GreetingHero, Letter, PhotoCollage | mirrored version of the left border |
| `public/assets/lace-border.png` | Letter | vintage lace frame behind the letter text |
| `public/images/song.mp3` | Starts when the envelope opens | background song |
| `public/assets/polaroid-1.jpg`, `polaroid-2.jpg` | LandingEnvelope, GreetingHero | photos peeking out of the envelope |
| `public/assets/photo1.jpg` – `photo6.jpg` | PhotoCollage | final collage photos |

Each component also has a `// EDIT:` comment right above the placeholder `<div>`/`<img>` telling you
exactly what to swap in.

## Customizing

- Change the recipient's name in `src/App.jsx` (`RECIPIENT_NAME` constant).
- Edit the letter's message directly inside `src/App.jsx`.
- Adjust colors/fonts in `tailwind.config.js` — the palette is centered on `mauve` (#965b79) and `cream` (#fbf6ec).
- Photo rotation/scatter pattern is controlled by the `PHOTOS` array at the top of `PhotoCollage.jsx`.
