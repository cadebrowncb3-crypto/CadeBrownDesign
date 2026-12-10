# Images that need higher-resolution replacements

All images on the site were extracted directly from `Cade_Brown_Portfolio.pdf`
(JPEGs copied byte-for-byte; images with transparency saved as lossless WebP).
The PDF embeds the files below at low resolution, so the site shows them no
larger than ~1.25× their native size. To replace one, export a larger version
from the original design file and drop it in at the **same path** (keep the
same aspect ratio, or update `w`/`h` in `src/data/projects.js` and remove
`lowRes: true`).

| PDF slide | What it is | File in this project | Size in PDF |
|---|---|---|---|
| 4 | Cold Blooded booklet cover mockup | `public/images/cold-blooded/cover-mockup.jpg` | 512 × 342 |
| 6–7 | Cold Blooded front cover | `public/images/cold-blooded/front-cover.webp` | 165 × 292 (cropped from a 512 × 342 mockup) |
| 6–7 | Cold Blooded spreads 1–16 | `public/images/cold-blooded/spread-01.webp` … `spread-16.webp` | 303 × 292 each (cropped from 512 × 342 mockups) |
| 7 | Cold Blooded back cover | `public/images/cold-blooded/back-cover.webp` | 165 × 292 |

Spread order on the site follows the PDF: Cold:, Contents, Into the Cold,
bobsled spread, The Underdogs, Ester Ledecká quote, Small Names Big Moments,
The Return, Mark McMorris, Vonn / Bjørndalen, Petra Majdič / Kevin Pearce,
Kaillie Humphries, The Legends, snowboard / no. 45, podium faces, Credits.

These extracted at good quality and need no action: cover graphic (4096 px),
About photo (1440 px), Cold Blooded angled spreads (3000 px), Momentum3 athlete
(2112 px), Gala program, Harbert tees and
Harbert Magazine (1280–1376 px wide).

The Momentum3 event arch, beanie, cap, lanyard/credential and hoodie images were
supplied separately (not from the PDF) at ~1500–2000 px and are used unchanged.

The Momentum3 watersports tower, beanie/cap on-model, Instagram feed,
Instagram countdown and sticker collection originals (full-size PNGs, ~25 MB
total) live in `source-images/momentum3/` and are not deployed. The site uses
WebP copies in `public/images/momentum3/` made by `tools/web_images.py`:
uniform scale-down only (long edge ≤ 1800 px, tower kept at 1536 px), never
cropped, so proportions match the originals. Re-run it if you replace an original.

## Nothing But Time (from EP-Presentation-CadeBrown.pptx)

Exported with `tools/album_images.py`: the deck's JPEGs are copied unchanged;
its PNGs are saved as WebP scaled down uniformly to ≤ 2000 px (never cropped,
except the two typography details, which use the deck's own slide-9 crops).
Images under 900 px wide are shown no larger than ~1.25× native size. The
smallest are the collage detail crops (hand marks 400 × 250, halftone 650 × 750,
layered paper 800 × 550), the eye motif crops (700 × 330, 540 × 330), the
mark-making study (666 × 882) and the Side A label (760 × 760) — larger exports
of these would let them display bigger.

## Backgrounds removed (shadows kept)

These product shots had their plain studio backdrop removed with
`tools/remove_backgrounds.py` (BiRefNet cut-out + the cast shadow rebuilt as a
soft transparent shadow): Momentum³ beanie, cap, lanyard/badge, both Instagram
phones, sticker sheet; Nothing But Time package, front, back and insert spread;
Cold Blooded cover mockup; Harbert Magazine; the two Harbert T-shirt photos
(shown anchored to the bottom of their tiles, since the models are cropped there). The originals are kept, unchanged,
in `source-images/original-backgrounds/` (not deployed).

Left with their backgrounds on purpose: the beanie/cap/hoodie model photos, scenes (arch, tower,
surfer, Cold Blooded flat-lay), the three logo marks, and the Gala program (its
navy fabric texture can't be separated cleanly from the shadow).

The Momentum³ Social row now shows the Champion (Nyjah Huston) and athlete
(Mason Broussard) Instagram mockups, background removed the same way; their
originals are in `source-images/momentum3/`. They replaced the earlier feed
mockup and sticker sheet (originals of those remain in
`source-images/original-backgrounds/`).

### Momentum³ additions (cubes, T-shirt, Instagram video)
- `event-cubes.webp`: flattened from `M3-Cubes.psd` (6430 px; scaled to 2400 px) with the
  studio backdrop removed. The 134 MB PSD is over GitHub's 100 MB file limit, so a
  full-resolution flattened copy is kept in `source-images/momentum3/M3-Cubes-flattened.webp`
  instead; keep the PSD itself on your computer.
- `tee-flat`, `tee-model`, `tee-angled`, `tee-detail`: the four photos of the T-shirt sheet,
  split at its gutters (flat and angled shots cut out). Each panel is ~520 px wide, so they
  display no larger than ~1.25× that; a higher-resolution export would let them show bigger.
  Sheet original: `source-images/momentum3/tee-sheet-original.webp`.
- `instagram-motion.mp4`: the Instagram video, used as-is (H.264, silent, 12 s), re-packaged
  so it starts streaming immediately; `instagram-motion-poster.webp` is its first frame.
