# Castle Kitchen Madness

A colorful medieval royal-kitchen game built with vanilla HTML, CSS and JavaScript.

## Run / publish
- Open `index.html` for a basic preview.
- For installable/offline PWA behavior, serve over HTTPS or localhost.
- GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.

## Current prototype — v1.1.0
- Animated butler who brings the current royal dish request in a picture bubble
- Pantry ingredients that can be dragged to workstations (or tapped, then placed on touchscreens)
- Separate cooking and bakery rooms
- Multiple preparation stations: boiling cauldron, fireplace, chopping board, drying rack, mixing bowl and stone oven
- Multi-step recipes that move a prepared batch between workstations
- Serving tray, gold and renown rewards
- Castle helper hiring, local saves, pause control and update / cached-release restore controls

## Current gameplay scope
This is a visual gameplay prototype. Workstation preparation currently resolves with a short visual delay rather than a fully simulated temperature, burning, or real-time cooking system. Butler movement is a CSS animation, and the ingredient / station art uses emoji and CSS rather than custom character illustrations. More detailed art, richer animations, timers, customer variety, employee assignment and sound are future improvements.

## Release checklist
For each release, update the version in `index.html`, `sw.js`, and `version.json` together. Publish the files to the default branch. The in-game restore control can switch to a previous cached app shell only on devices that already cached that release; it cannot restore a release the device never downloaded.

## Holiday events
The earlier seasonal-event notice and starter holiday list are not yet connected to themed gameplay in this visual prototype. A maintained calendar and holiday-specific art / recipes remain future work.
