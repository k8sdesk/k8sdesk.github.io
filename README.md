# k8sdesk.github.io

The K8sDesk website: https://k8sdesk.github.io

Plain HTML, CSS and one small script — no build step. Pushing to `main` publishes it (GitHub Pages, from the root of this branch).

- `index.html` — the page
- `refund.html`, `privacy.html`, `copyright.html` — the policy pages, linked from the Plans section and the footer
- `styles.css` — styles; the palette matches the app
- `main.js` — shows the latest release version next to the download button, and the "Manage subscription" link
- `config.js` — the site's settings (there is no build step, so no environment variables): Dodo product ids for the buy buttons and the business id for the "Manage subscription" link. It holds two sets: the published one, empty until live mode is ready, and a test-mode one used only when the page is opened on `localhost`
- `assets/img/` — app screenshots (1280×800, taken from the app's demo mode)

Preview locally:

```bash
python3 -m http.server 4321
```

Download links point at the latest release of [k8sdesk/k8sdesk](https://github.com/k8sdesk/k8sdesk), so a new app release needs no change here.
