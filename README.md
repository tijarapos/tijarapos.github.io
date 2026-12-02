# tijarapos.github.io

Homepage for Tijara POS, served by GitHub Pages at https://tijarapos.github.io.

Plain HTML, CSS and JavaScript; no build step. Edit `index.html`, `styles.css` and `main.js`, push to
`main`, and Pages publishes within a minute.

- Download buttons read the latest published release of
  [AhsanRao/tijara-pos-releases](https://github.com/AhsanRao/tijara-pos-releases) through the GitHub
  API and fall back to its releases page.
- Screenshots in `assets/shots/` come from the demo shop (`pnpm seed` in the app repo).
- `hms/` is Tijara HMS's page (linked from the app's About), with its privacy policy and terms; its
  downloads read [AhsanRao/tijara-hms-releases](https://github.com/AhsanRao/tijara-hms-releases)
  (tags `hms-vX.Y.Z`) and its screenshots in `assets/shots/hms/` come from `pnpm docs:hms:shots`.
- Preview locally: `python3 -m http.server 8765`, then open http://localhost:8765.
- `.nojekyll` makes Pages serve the files as they are.
