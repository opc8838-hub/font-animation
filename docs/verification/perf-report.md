# CellMotion performance verification

## Asset measurements (bytes)

| Metric | Before | After |
|---|---:|---:|
| Ready previews | 47/65 | 65/65 |
| Card MP4 bytes | 88,684,700 | 4,605,250 |
| Non-SVG covers | 10,529,140 | 584,790 |
| Paper PNGs / WebP | 13,481,215 | 709,088 |
| Hero desktop | 3,122,158 | 1,041,111 |
| Hero mobile | 1,671,747 | 515,134 |
| WASM | 32,232,419 | 10,227,354 (gzip) |

The independent reconstructed Git baseline is below. Local timing is not a production CDN speed claim.

## Browser observations (initial navigation)

| Device | Page | Requests | Transfer bytes | Dictionary | Playing | DCL ms | Errors | HTTP errors |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| desktop | index.html | 20 | 1710489 | 0 | 18 | 363 | 0 | 0 |
| desktop | cellmotion-components.html | 19 | 945828 | 0 | 9 | 224 | 0 | 0 |
| desktop | cellmotion-editors.html | 16 | 823219 | 0 | 9 | 232 | 0 | 0 |
| desktop | oddball.html | 18 | 1587395 | 0 | - | 266 | 0 | 0 |
| desktop | dither-ascii.html | 27 | 2973748 | 0 | - | 764 | 0 | 0 |
| desktop | video-compare.html | 32 | 3283572 | 0 | - | 2376 | 0 | 0 |
| desktop | typecascade.html | 105 | 11238213 | 0 | - | 1773 | 0 | 0 |
| desktop | paper-fonts.html | 9 | 671859 | 0 | - | 280 | 0 | 0 |
| mobile | index.html | 18 | 1160610 | 0 | 8 | 210 | 0 | 0 |
| mobile | cellmotion-components.html | 17 | 847726 | 0 | 8 | 114 | 0 | 0 |
| mobile | cellmotion-editors.html | 17 | 847726 | 0 | 8 | 91 | 0 | 0 |
| mobile | oddball.html | 18 | 1587395 | 0 | - | 266 | 0 | 0 |
| mobile | dither-ascii.html | 27 | 2973748 | 0 | - | 611 | 0 | 0 |
| mobile | video-compare.html | 32 | 3283572 | 0 | - | 483 | 0 | 0 |
| mobile | typecascade.html | 105 | 37460826 | 0 | - | 792 | 0 | 0 |
| mobile | paper-fonts.html | 9 | 671859 | 0 | - | 180 | 0 | 0 |

Initial component library playback: desktop: 6, mobile: 4

## Service Worker

PASS: controlled offline component library reload

## Compatibility and export checks

- PASS desktop ribbon: 5 playing videos; buffered sources retained offscreen
- PASS reduced: 0 automatic videos; visibility resume in saveData mode
- PASS saveData: 4 automatic videos; visibility resume in saveData mode
- PASS construct.html: live canvas, no HTTP/page errors
- PASS crash.html: live canvas, no HTTP/page errors
- PASS Oddball PNG export: 21037 bytes
- PASS Oddball GIF export: 612911 bytes
- PASS Oddball MP4 export: 99638 bytes
- PASS paper-type original texture PNG export: 2455825 bytes
- PASS packed WASM MPEG-4 to H.264: 12213 bytes, native video decodes

## Failures

None

## Reconstructed Git baseline (d58864592e9ab63752aa7da277312e657a5b1f35)

| Device | Page | Requests | Resource transfer bytes | Dictionary | Playing | DCL ms |
|---|---|---:|---:|---:|---:|---:|
| desktop | index.html | 15 | 4130892 | 1 | 2 | 189 |
| desktop | cellmotion-components.html | 22 | 3211831 | 1 | 2 | 54 |
| desktop | cellmotion-editors.html | 22 | 3211831 | 1 | 2 | 50 |
| mobile | index.html | 13 | 2645430 | 1 | 2 | 87 |
| mobile | cellmotion-components.html | 22 | 3211831 | 1 | 2 | 54 |
| mobile | cellmotion-editors.html | 22 | 3211831 | 1 | 2 | 62 |

## Additional final asset and regression checks

- `python scripts/optimize-card-videos.py --validate-only`: PASS 65/65 H.264 Main, exact yuv420p, 24fps, no audio, even dimensions, width <=480, faststart and size cap.
- `python scripts/capture-card-previews.py --validate-only`: PASS all 18 encoded previews; minimum maximum sampled pixel mean difference 1.24 (threshold 0.7). Contact sheet: `new-previews-contact-sheet.jpg`.
- `python scripts/optimize-fonts.py --validate-only`: PASS all 55 mappings, complete cmap and horizontal metrics, 9 progressive UI subsets. Source 61,767,332 bytes; complete WOFF2 33,753,996 bytes; combined preview subsets 1,615,760 bytes. Source fonts retained for original downloads and legacy renderers.
- `python scripts/audit-unused-media.py`: no remaining identical GIF groups. Six duplicate GIFs, six unused old preview MP4s and 24 obsolete thumbnail files moved out of the publishing tree after checks. Existing references prevent removal of hero-11s.mp4 (test), continuation-card.mp4 (analysis), curvedgallery-portraits-demo.mp4 (test), NotoSansSC-vf.ttf (README; outside publishing tree).
- `node tests/prepare-homepage-cache.cjs`: PASS explicit CSS revisions, unversioned CSS fallback, all three inline entry pages, nested lazy encoder and idempotence.
- Legacy gallery `?legacy=1`: 65 preview videos, no page errors or HTTP errors.
- Type Cascade For AI: JSON manifest downloaded (10,380 bytes); live preview player signalled ready, same manifest current editor handoff, no console or page errors.
- Site size gate passes; largest file `assets/presets/split-flip-default.json` is 22,515,595 bytes, below 26,214,400.
- Original removed files were moved to `TEMP/cellmotion-perf-20261208-backup` instead of irreversible deletion.

Publishing tree: 606,660,763 bytes before -> 489,098,196 bytes after (1705 files).

## Cloudflare Pages handoff

- Build command: `node scripts/prepare-homepage.mjs`
- Output directory: `site`
- Build script checks each file against 25 MiB before upload. `_headers` and `sw.js` are included. WASM is losslessly gzip packed and verified by SHA-256 before real local conversion; custom trusted mirror via `window.CellMotionFFmpegBaseURL`, with pinned public CDN mirrors as fallbacks.
- No remote deployment/push was attempted. Local HTTP timings are not production edge timings. Type Cascade still transfers about 37.46 MB on initial navigation, mainly original transparent-animal assets and its dynamically inserted legacy logo; optimization of that shared asset picker is outside the explicitly scoped media/card/font work. No 100x latency claim is supported by these measurements.
