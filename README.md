# Castle Kitchen Madness

A lightweight medieval royal-kitchen management game built with vanilla HTML, CSS and JavaScript.

## Run / publish
- Open `index.html` for a basic local preview.
- For installable/offline PWA behavior, serve over HTTPS or localhost.
- GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.

## First playable foundation (v1.0.1)
- Separate royal kitchen and bakery modes
- Ingredient selection and three-ingredient recipe matching
- Royal guest orders and gold / renown rewards
- Castle management with hireable helpers and capped away earnings
- Local progress saving
- Pause control and in-game information panel
- Service-worker cache for offline launches
- Previous cached-shell restore support, available after at least two releases have been installed on a device

## Release checklist
For each release, update the version in `index.html`, `sw.js`, and `version.json` together. Publish the files to the default branch. Keep previous release commits; the in-game restore control can switch to the previous cached app shell only on devices that already cached that release. It cannot restore a release that the device never downloaded.

## Holiday events
The current build has a 21-day seasonal-event notice and an initial US federal holiday date list. It does **not** yet contain the complete set of state-specific holidays or holiday-themed recipes/art. Those will be added through a maintained holiday data file in a later update; state observances differ and should be verified rather than guessed.

## Known prototype limits
This is an initial playable foundation, not a finished commercial game. Cooking preparation currently uses simple ingredient matching rather than animated timed stations. The next development pass should add real cook/bake timers, richer order flow, a proper employee assignment system, tested save migration, full holiday data and visual polish.
