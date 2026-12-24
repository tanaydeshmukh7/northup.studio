# Review — Northup Studio Launch Reel (`001_northup-launch-reel`)

## 1. Creative Calls & Alternatives
- **Built:** Storyline A ("Point North") — a 24 s `1080 × 1920` (`30 fps`) vertical launch film moving from Northup's fiery Obsidian compass hook → generic template tension wipe → three real shipped client projects (`Arulis`, `Atelier`, `DropCult`) → Warm Ivory `#F5F1EB` manifesto contrast card → Compass + `northup.studio` end card.
- **Not built:** Storyline B ("Before & After Northup" split-screen) and Storyline C ("Built to Outlast" pure kinetic type) — documented in `STORYLINES.md`.

## 2. Checks & Visual Inspection
- **`hyperframes check --json` (revision `e5c93e54-968d-4b1c-9498-c35edff2617c`):**
  - `lint`: `0` errors, `0` warnings
  - `runtime`: `0` errors
  - `layout`: `0` errors, `0` warnings, `0` info (`120..780 × 288..1248` cross-platform safe zone verified across 10 samples + 23 overlap checks)
  - `contrast`: `23/23` passed (`0` warnings)
  - `craft`: `0` errors, `1` intentional warning (`film_silent`)
- **Visual inspection (`review-beats.jpg`, `review-seam-01..04.jpg`, `review-phone.jpg`, and follow-up `contact-sheet.jpg`):**
  - Fixed P0: replaced opaque `compass-emblem.png` on `scene-endcard` with transparent `compass-hero.png` and darkened the left vignette so `logo.png` reads cleanly.
  - Fixed P1: adjusted `scene-tension` clip timing & `immediateRender: false` on exit `fromTo` tweens, sped up `scene-manifesto` ivory flood (`0.24 s`), and shifted `end-safe` to `left: 132px` so zero text touches the safe-zone edge.
- **Audio:** Silent delivery (no HeyGen account signed in and no local audio tracks in `video-projects/_music`). Verified post-render with `hyperframes audio northup-launch-reel.mp4 --json` (`"error": "no audio stream"`, measured programmatically, not heard).
- **Rendered Output:** `video-projects/001_northup-launch-reel/05_exports/reels-9x16/northup-launch-reel.mp4` (`6.0 MB`, `24.0 s`, `1080×1920 @ 30 fps`, `delivery` quality, rendered in `1m 17.9s`).

## 3. Weakest Shot & Next Iteration
- **Weakest area:** The film is currently silent; adding a 120 BPM minimal dark synth bed plus 4–5 transient hits (scanline wipe at `4.15 s`, client cuts at `6 s`/`9 s`/`12 s`, ivory flip at `15 s`, compass land at `19.5 s`) will lock in the rhythm.
- **Warnings kept on purpose:** `film_silent` (`index.html`) — no audio source available in this session.
