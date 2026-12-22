# SecScan website
Static site, no build step. Edit page content in the .html files; header and footer are in assets/js/main.js; styles in assets/css/styles.css.

Preview: `python3 -m http.server` in this folder, then open http://localhost:8000.

Deploy: copy the folder's contents to the root (or /docs) of your repository, then in Settings > Pages choose "Deploy from a branch" and that folder. All paths are relative, so project subpaths work.
Fonts: Inter is self-hosted in assets/fonts (SIL OFL 1.1); no third-party requests are needed to render the site.
