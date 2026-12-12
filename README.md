# DOOM — The Incursion Hub

An interactive multiverse monitoring terminal built around Marvel Studios' *Avengers: Doomsday*. Instead of a standard movie landing page, the site puts you inside a tactical tracking station monitoring the collision of Earth-616, Earth-828, and Earth-10005.

---

## What's Inside

- **Incursion Countdown & Radar:** A live release countdown paired with an animated SVG orbital radar tracking the three colliding realities, plus a trailer modal.
- **Multiverse Roster:** Filter the ensemble cast across realities (`Earth-616`, `Earth-828`, `Earth-10005`) with interactive 3D flip cards showing power stats, weapons, and allegiance.
- **Victor Von Doom Dossier:** A dedicated breakdown of Doctor Doom featuring an interactive **Tech vs. Sorcery** toggle that shifts the dossier between Latverian armor schematics and dark arcane lore.
- **JARVIS-9 Terminal:** A collapsible command-prompt chat widget where you can ask about Doom, the colliding universes, and release showtimes.
- **Synthesized Web Audio HUD:** A floating corner audio controller built with the Web Audio API (no external audio files) that generates a low-frequency space-station drone and subtle UI click/hover feedback, complete with a master mute toggle.
- **MCU Watchlist Tracker:** A local-storage checklist of prerequisite movies and series with a live readiness percentage bar.
- **Ticket & Format Simulator:** Compare theatrical aspect ratios (IMAX Laser, Dolby Cinema, 4DX, ScreenX), pick seats on an interactive map, and generate a downloadable digital screening pass.
- **Doomsday Protocol (Easter Egg):** Flip the switch in the navbar to trigger a brief glitch and switch the entire interface into a Latverian emerald takeover.

---

## Design & Visual Direction

I wanted the UI to feel more like a tactile film prop or tactical control room than a typical dark-mode template:
- **Color & Surface:** Matte obsidian surfaces paired with subtle film-grain texture, hairline borders, and restrained Latverian emerald accents.
- **Liquid Emerald Buttons:** Custom CSS/SVG wave-fill buttons with cursor-tracking light refraction that rise like liquid on hover.

---

## Tech Stack

- **HTML5 & CSS3 / Tailwind CSS** (custom properties, 3D card transforms, keyframe animations)
- **Vanilla JavaScript** (DOM state, `localStorage` persistence, interactive seat mapping)
- **Web Audio API** (real-time oscillator and filter synthesis for ambient sound and UI cues)
- **Inline SVG** (collision radar, tactical icons, and holographic pass graphics)

---
