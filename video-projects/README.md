# Northup Studio — Video Production Workspace

Production workspace for **Northup Studio** vertical Reels & Shorts (`9:16` · `1080×1920`) using **DaVinci Resolve** and **Adobe After Effects**.

---

## Directory Structure

```text
video-projects/
├── _assets/
│   └── brand/               # Seeded studio logos, 3D compass, gradients & emblems
├── _templates/
│   ├── after-effects/       # Master .aep HUD, title & kinetic caption comps
│   └── davinci-resolve/     # Master .drp / .drt 9:16 timelines & Fusion macros
├── _luts/                   # Fiery Obsidian / Tech-Noir .cube LUTs
├── _music/                  # Licensed beds, risers, clicks & sub-drops
├── _fonts/                  # Jaro, Anton, IBM Plex Mono local font files
├── _TEMPLATE_PROJECT/       # Clean blueprint cloned by new-video-project.ps1
├── 001_northup-launch-reel/ # First active Reel project
└── new-video-project.ps1    # One-command numbered project generator
```

### Per-Project Layout (`NNN_project-slug/`)

```text
NNN_project-slug/
├── PROJECT_BRIEF.md         # Hook, script, shot list, audio & export checklist
├── 01_footage/
│   ├── a-roll/              # Talking head / camera originals
│   ├── b-roll/              # Studio shots, textures, lighting clips
│   └── screen-recordings/   # 60fps UI/site/Figma captures
├── 02_audio/
│   ├── vo/                  # Voiceover takes & processed stems
│   ├── sfx/                 # Risers, clicks, mechanical ticks, sub-hits
│   └── music/               # Project-specific music cuts
├── 03_ae/
│   ├── comps/               # After Effects .aep project files
│   └── renders/             # ProRes 4444 (alpha) HUDs, title cards & kinetic type
├── 04_resolve/
│   ├── timelines/           # DaVinci Resolve .drp backups & .drt timelines
│   └── cache/               # Optimized media / render cache (gitignored)
├── 05_exports/
│   ├── master/              # ProRes 422 HQ archive masters
│   ├── reels-9x16/          # Final H.264 1080x1920 social exports
│   └── review/              # WIP cuts for review
└── 06_covers/               # 9:16 cover frames & IG grid crops
```

---

## Create a New Video Project

From the repo root or `video-projects/`:

```powershell
.\video-projects\new-video-project.ps1 -Slug "case-study-breakdown" -Title "How We Engineered Arulis"
```

This automatically scans existing `NNN_*` folders, assigns the next 3-digit index (e.g., `002_case-study-breakdown`), clones `_TEMPLATE_PROJECT/`, and pre-fills `PROJECT_BRIEF.md`.

---

## Technical & Brand Defaults

| Setting | Specification |
| :--- | :--- |
| **Aspect / Resolution** | `9:16` Vertical · `1080 × 1920` |
| **Frame Rate** | `30 fps` default (`60 fps` for smooth UI/cursor screen breakdowns) |
| **Delivery Codec** | H.264 High Profile · `20–30 Mbps` VBR 2-pass · `.mp4` |
| **Archive Master** | Apple ProRes 422 (or 4444 with Alpha for AE overlays) |
| **Audio Loudness** | `-14 LUFS` integrated · `-1.0 dBTP` true peak |
| **Safe Zones (9:16)** | Keep hooks & captions inside center `960 × 1260`; **top 220 px** & **bottom 320 px** clear of critical text |
| **Brand Reference** | See [`../brand/BRAND_DESIGN_SYSTEM.md`](../brand/BRAND_DESIGN_SYSTEM.md) |
