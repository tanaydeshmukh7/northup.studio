# Northup Studio — Brand Design System

**Version:** 1.0  
**Established:** 2026 (`18.5204° N, 73.8567° E` · Pune, India)  
**Scope:** Web, 9:16 Vertical Reels & Shorts, Social, Motion Graphics  
**Machine-Readable Tokens:** [`brand/tokens.json`](./tokens.json) · [`brand/tokens.css`](./tokens.css)

---

## 1. Brand Foundation & Voice

- **Name:** Northup Studio (`northup.studio`)
- **Disciplines:** `BRANDING × WEB × AI`
- **Primary Tagline:** *Lost online? We'll point you north.*
- **Studio Promise:** *Clear thinking. Considered design. Built to work long after launch.*

### Voice & Tone: Architectural & Sharp
Northup Studio speaks with **technical-editorial clarity**—concise, high-authority, and free of agency fluff.
- **Do:** Lead with crisp declarative lines, concrete engineering/design outcomes, and structured telemetry markers (`[ EST. 2026 ]`, `BRANDING × WEB × AI`, `ZERO CODE OBSOLESCENCE`).
- **Don't:** Use filler adjectives ("revolutionary", "world-class", "synergy"), excessive exclamation marks, or cluttered emoji strings.
- **Reel Hook Formula:** Max 4–7 words in `Jaro` naming a sharp tension or outcome, followed by a grounded `IBM Plex Mono` proof point.

---

## 2. Color System & Surface Polarity

Northup Studio operates on a **Dark-First Obsidian** visual system anchored by a **4-step Fire Scale**, with **Warm Ivory** reserved exclusively for high-contrast editorial/manifesto moments.

### 2.1 Primary Dark Surfaces
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--nu-bg-obsidian` | `#0B0908` | Primary page canvas, Reel base background, dark frame interior |
| `--nu-bg-void` | `#080302` | Outer radial gradient falloff & deep shadow vignettes |
| `--nu-bg-secondary` | `#15100E` | Card surfaces, modal containers |
| `--nu-bg-surface` | `#1E1613` | Elevated inner panels |
| `--nu-bg-pill` | `#241A16` | Badges, tags, interactive pills |
| `--nu-bg-bronze` | `#26130E` | Warm bronze accent surfaces & scrollbar thumbs |

> **Canvas Rule:** Avoid raw `#FFFFFF` page backgrounds in new layouts or Reels. Default to `#0B0908` Obsidian.

### 2.2 Unified Fire Scale (Primary Accents)
All legacy warm-orange variants (`#FF4500`, `#FF5500`, `#FF7C00`, `#ff4d00`) are harmonized into four canonical Fire tokens:

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--nu-fire-primary` | `#FF4D0A` | Primary CTAs, active markers, highlighted headline words, glow rims |
| `--nu-fire-amber` | `#FF8738` | Eyebrows (`BRANDING × WEB × AI`), gradient highlights, hover border energy |
| `--nu-fire-crimson` | `#D41600` | Mid-stop for radial studio lighting auras |
| `--nu-fire-ember` | `#760900` | Outer warm falloff for hero & end-card gradients |

### 2.3 Editorial Contrast Mode (Warm Ivory Cards)
Reserved for manifesto statements, key thesis slides, and print-like contrast cards:
- **Surface Gradient:** `#FAF8F5` → `#F8F5F0` → `#F5F1EB` (`1px solid #E7E2D8`)
- **Primary Ink:** `#0F0E0C` · **Secondary Ink:** `#544E48` · **Telemetry Ink:** `#8C827A`
- **Accent on Ivory:** `#FF4D0A` (never low-contrast yellow/amber text on ivory)

### 2.4 Glassmorphism & Borders
- **Hairline Border:** `1px solid rgba(255, 255, 255, 0.12)` (hover/focus: `rgba(255, 135, 56, 0.30)`)
- **Glass Nav:** `rgba(21, 16, 14, 0.78)` + `backdrop-filter: blur(20px)`
- **Glass Card:** `rgba(21, 16, 14, 0.90)` + `backdrop-filter: blur(16px)`
- **Glass Pill:** `rgba(36, 26, 22, 0.85)` + `backdrop-filter: blur(12px)`

---

## 3. Typography System (Strict 3-Font Hierarchy)

New Northup Studio web interfaces, Reels, and brand collateral use **three fonts only**:

| Tier | Font Family | Case & Tracking | Primary Roles |
| :--- | :--- | :--- | :--- |
| **Display / Hook** | **`Jaro`** | Sentence or Uppercase · `0em` tracking · `0.94` leading | Hero headlines, `northup.studio` wordmark, 9:16 Reel hooks |
| **Callout / Statement** | **`Anton`** | Uppercase · `-0.02em` tracking · `0.95` leading | Condensed section headlines, monumental statements, video beat slams |
| **System / Body / HUD** | **`IBM Plex Mono`** | Normal (`body`) or Uppercase `0.20–0.24em` (`HUD`) | Body copy, navbar links, CTA buttons, telemetry tags, Reel captions & lower thirds |

### Consolidation & Deprecation Rules
- **`Keania One`** (previously on navbar links/buttons) and **`Hammersmith One`** (previously on BrandPromise) are **retired from new design system specs**. Migrate new nav/buttons to **`IBM Plex Mono`** (semibold/bold, uppercase, `0.12–0.20em` tracking) and new condensed statements to **`Anton`**.
- **Case Study Isolation:** Client case study pages (`Arulis`, `DropCult`, `Atelier`, `Maison`, `Aurex`) retain their own bespoke typography (`Playfair Display`, `Montserrat`, `Syne`, `Oswald`, `JetBrains Mono`) strictly inside their case-study sandboxes—never on Northup Studio brand channels.

---

## 4. Logo, Compass Emblem & Telemetry Markers

- **Master Assets Location:** [`video-projects/_assets/brand/`](../video-projects/_assets/brand/) and [`public/assets/`](../public/assets/)
- **Primary Lockups:**
  1. **Logo Mark (`northup-logo.png`):** Used in top navbars, video end cards, and clean dark headers.
  2. **Fiery 3D Compass (`northup-compass-3d.glb` / `northup-compass-emblem-fiery.png`):** Signature architectural anchor; always lit with warm `#FF4D0A` / `#FF8738` rim glow against `#0B0908` Obsidian.
  3. **Wordmark (`northup.studio`):** Set in `Jaro` uppercase/lowercase with clean breathing room (`≥ 1×` cap height clearspace on all sides).
- **Telemetry Corner Markers (`IBM Plex Mono`, 10–11px web / 26–28px 1080p Reel):**
  - Top-left: `● EST. 2026` (dot in `#FF4D0A`)
  - Bottom-left: `↗ PUNE, INDIA [ 18.5204° N, 73.8567° E ]`
  - Manifesto corners: `[ PHILOSOPHY × 360° N ]` / `[ 2026 REF. 01 ]`

---

## 5. Motion Grammar: Editorial Tech-Noir

Motion must feel **weighted, architectural, and deliberate**—never bouncy or cartoonish.

- **Master Ease Curve:** `cubic-bezier(0.16, 1, 0.3, 1)` (exponential deceleration)
- **Standard Timing:**
  - Micro-interactions / hovers: `200ms`
  - Masked text upward reveals (`y: 95% → 0%` inside `overflow: hidden`): `500ms`, `40ms` per-word stagger
  - Horizontal clip-path accent reveals (`inset(0 100% 0 0) → inset(0 0% 0 0)`): `550ms`
  - Ambient lighting pulse: `6000ms` ease-in-out loop
- **Textures & Lighting:** Subtle 35mm film grain (`3–5%` opacity), radial crimson-to-orange studio rim-lighting, and crisp `1px` hairline frames (`rounded-[20px]` to `rounded-[44px]`).

---

## 6. 9:16 Vertical Reels & Shorts Specification (DaVinci Resolve + AE)

### 6.1 Canvas & Safe Zones (`1080 × 1920`)
- **Top Dead Zone (`0 – 220 px`):** Keep clear of critical text (camera/status bar & platform headers). Optional subtle `[ EST. 2026 ]` marker sits just below at `y = 230 px`.
- **Active Hook Zone (`240 – 620 px`):** `Jaro` (`88–104 px`, `#FFFFFF` with `#FF4D0A → #FF8738` gradient highlight word).
- **Center Stage (`620 – 1320 px`):** Subject, 3D Compass, UI/device breakdown inside `1px` hairline rounded frame (`24px` radius), or Warm Ivory `#F5F1EB` manifesto flash card.
- **Kinetic Caption Zone (`1340 – 1560 px`):** Word-by-word or phrase-by-phrase **`IBM Plex Mono`** (`40–44 px`, `600` weight, `#F5F1ED` on `#0B0908`/80% pill or subtle drop shadow, active word in `#FF8738` or `#FF4D0A`).
- **Bottom Dead Zone (`1600 – 1920 px` / bottom `320 px`):** Keep **100% clear** of captions and key UI (covered by Instagram Reels / YouTube Shorts captions, handles, and action icons).

### 6.2 Technical Delivery Defaults
- **Frame Rate:** `30 fps` standard (`60 fps` when featuring rapid UI/cursor recordings)
- **DaVinci Resolve Color:** Rec.709 Gamma 2.4 · Shadows anchored near `#0B0908`, highlights warm-pushed toward `#FF8738`, subtle grain pass.
- **Audio Mix:** `-14 LUFS` integrated loudness · `-1.0 dBTP` true peak ceiling.
- **Exports:**
  - `05_exports/master/` → Apple ProRes 422
  - `05_exports/reels-9x16/` → H.264 High Profile, `20–30 Mbps` VBR 2-pass, AAC `320 kbps`
  - `03_ae/renders/` → Apple ProRes 4444 (RGB + Alpha) for HUD/type overlays
