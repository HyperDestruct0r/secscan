# SecScan Pass 1.1 progress
## Objective
Upgrade visuals, motion and the Sentinel showcase. No invented data, GitHub Pages only.
## Architecture
Static HTML pages plus status/; assets/css/styles.css; assets/js/main.js; neural-grid.svg. No build step.
## Design decisions
Existing tokens kept (navy, cyan, gold, Inter). New styles in motion.css. Motion is limited to headings and lists.
## Completed
- Inspection (partial: shared CSS/JS, home, start of Sentinel page)
- Scroll reveals, homepage opening transition, button hover light
- Homepage Sentinel video showcase (WebM, MP4, poster), lazy loaded, pause control, reduced-motion and data-saver aware
## Modified
All HTML pages (two asset tags); index.html (showcase replaces the static preview figure)
## Added
assets/css/motion.css, assets/js/motion.js, assets/videos/sentinel-demo.{webm,mp4,-poster.webp}, this file
## Remaining / next steps, in order
1. Browser check of homepage at desktop and phone widths; tune overlay and crop.
2. Homepage narrative sections (mission, capabilities, research, focus areas, company, closing CTA).
3. Pinned Sentinel workflow; Neural Grid parallax and accents.
4. Sentinel page showcase and interface previews.
5. Research, About, Resources layouts.
6. Trust Center and System Status.
7. Navigation polish, responsive, accessibility, performance QA.
## Known issues / visual
Video is a drawn recreation, not a screen capture; icons are simplified. It is cropped or faint behind the overlay at some widths (unverified).
## Test results
Static only: see reply. No browser testing. No production build exists.
## Demo video fidelity correction
- Video rebuilt as an HTML replica of the screenshot (1920x1080, 20 s, 20 fps); poster is now the welcome screen. Sentinel source was not available.
- Analysis and results states are illustrative inventions.
- motion.css: video shown uncropped beside the copy above 1100px, stacked at or below. index.html and motion.js unchanged.
- Not browser tested. Next: check homepage widths and video legibility.
