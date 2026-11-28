# Castle Kitchen Madness

A lightweight, offline-capable medieval kitchen management game built with vanilla HTML, CSS and JavaScript.

## Play locally
Open `index.html` in a browser. For full offline/PWA behavior, serve the folder over HTTPS or localhost so the service worker can register.

## GitHub Pages
Repository Settings → Pages → Deploy from branch → `main` / root.

## Current prototype
- Royal kitchen and separate bakery modes
- Ingredient selection and recipe matching
- Royal guest orders and rewards
- Castle management with hireable helpers and capped away earnings
- Local progress saving
- Pause control and information panel
- Service-worker shell cache for offline launches

## Versioning
Update `version.json` and the `VERSION` constants in `index.html` and `sw.js` together for each release. Keep prior GitHub commits as the source of truth for rollback. The in-game rollback control is a placeholder in this first release; a safe version-switching mechanism will be added after the first upgrade exists.

Holiday schedule is currently a starter list and needs a full US federal + state holiday calendar before seasonal content is considered complete.
