GOAL:    A viewer immediately recognizes Northup Studio as a high-craft branding, web, and AI studio and feels compelled to start a project.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    24 s x 30 fps = 720 frames (structured on 120 BPM = 15 frames per beat, 60 frames per 2s bar)
LOOK:    Ground #0B0908 Obsidian with radial studio aura (#FF4D0A -> #D41600 -> #760900 -> #080302) and 1px rgba(255,255,255,0.12) editorial frames;
         Scene 4 switches to Warm Ivory monograph (#FAF8F5 -> #F5F1EB, 1px #E7E2D8 border, #0F0E0C ink);
         Display face Jaro (88-100 px, 0em tracking, 0.94 line-height); Callout face Anton (72-86 px, -0.01em tracking, 0.95 line-height); System face IBM Plex Mono (28-36 px, 0.14-0.20em uppercase tracking);
         Accent #FF4D0A (primary) and #FF8738 (amber eyebrow/highlight) strictly rationed to one highlighted word/element per shot;
         Subtle ambient vignette (6%) and radial crimson depth behind hero frames.
OBJECTS: 1) Fiery Northup Compass (assets/compass-hero.png & assets/compass-emblem.png)
         2) Real shipped client UIs: Arulis (assets/arulis-desktop.png, assets/arulis-mobile.png), Atelier (assets/atelier-desktop.png, assets/atelier-mobile.png), DropCult (assets/dropcult-desktop.png, assets/dropcult-mobile.png)
         3) Official Northup wordmark/logo (assets/logo.png)
         4) Warm Ivory Editorial Monograph Card (#F5F1EB with 1px #E7E2D8 border)
MOTION:  Master editorial reveal curve cubic-bezier(0.16, 1, 0.3, 1) / expo.out; arrivals 12-18 frames (0.4-0.6 s), exits 6-8 frames (0.2-0.26 s);
         All readable content stays strictly inside the cross-platform 9:16 safe box (x: 120..780 px, y: 288..1248 px);
         Masked upward line reveals (yPercent 100 -> 0 inside overflow:hidden) and horizontal clip-path highlight wipe on "north.";
         Never tween visibility/display on .clip elements; animate inner elements with gsap.fromTo.
SHOTS:
  - Shot 1 (0.0-3.0s, frames 0-90, scene-hook): Frame 0 opens on Compass + "Lost online?" in Jaro (visible at t=0); clip-path reveal on "north." (#FF4D0A->#FF8738) at 0.35s; "BRANDING x WEB x AI" eyebrow in IBM Plex Mono (28px). Exits via radial push-in at 2.75s.
  - Shot 2 (3.0-6.0s, frames 90-180, scene-tension): Architectural grid lines + Anton "TEMPLATES BLEND IN." wipes away under fiery #FF4D0A scanline into "SYSTEMS THAT STAND APART." + "PUNE x WORLDWIDE" marker. Hands off via upward panel wipe at 5.75s.
  - Shot 3 (6.0-15.0s, frames 180-450, scene-proof): Three consecutive real-UI client beats (3.0s each) framed in 1px Obsidian glass containers with layered mobile cutouts:
      6.0-9.0s: 01 / ARULIS — Brand Identity & Digital Flagship (arulis-desktop.png + arulis-mobile.png)
      9.0-12.0s: 02 / ATELIER — Bespoke Web Architecture (atelier-desktop.png + atelier-mobile.png)
      12.0-15.0s: 03 / DROPCULT — High-Craft Commerce (dropcult-desktop.png + dropcult-mobile.png)
  - Shot 4 (15.0-19.5s, frames 450-585, scene-manifesto): Colour flood into Warm Ivory (#FAF8F5 -> #F5F1EB) editorial monograph card; Anton 3-line reveal: "CLEAR THINKING." / "CONSIDERED DESIGN." / "BUILT TO WORK LONG AFTER LAUNCH." (#FF4D0A on "LONG AFTER LAUNCH.").
  - Shot 5 (19.5-24.0s, frames 585-720, scene-endcard): Return to Obsidian + Crimson radial studio glow; Fiery Compass emblem lands centered, Northup logo.png + "northup.studio" (Jaro) + pill CTA "START A PROJECT ->" (#FF4D0A) + "18.52° N · PUNE, INDIA" held clean for 2.5s.
SOUND:   Silent delivery (no HeyGen account signed in and no local audio tracks in project); rhythmic beat structure ready for 120 BPM audio bed.
BANNED:  Empty black Frame 0; text under 28px; text outside 120..780 x 288..1248 safe zone; docked corner watermarks; invented UI mockups; floating particle clutter; continuous idle loops on readable text.
QA:      Check t=0s (Frame 0 hook + compass), t=1.5s ("We'll point you north." landed), t=4.5s (Tension callout), t=7.5s / 10.5s / 13.5s (Arulis / Atelier / DropCult real UIs), t=17.5s (Warm Ivory manifesto contrast), t=22.5s (End card lockup & CTA hold).
