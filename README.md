# SecScan website
Static HTML, CSS and JavaScript. No build step.

## Files
- Seven pages in the root (article.html is an unpublished draft template).
- assets/css/styles.css, assets/js/main.js (optional enhancements), assets/logo.svg, assets/fonts/ (Inter, SIL OFL 1.1).
- The header and footer are written into every page: apply navigation changes to all seven.

## Publishing an article
Copy article.html, follow the comment inside it, then add an entry on research.html.

## Deploying to GitHub Pages
1. Copy this folder's contents to the repository root or /docs, then commit and push.
2. In Settings > Pages, choose "Deploy from a branch" and that folder.
3. Open the site and check the pages and prototype link.

All paths are relative, so repository subpaths work. Local preview: `python3 -m http.server`.
