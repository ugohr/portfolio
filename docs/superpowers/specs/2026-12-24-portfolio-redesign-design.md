# Portfolio redesign

**Why:** win Ugo mobile work (freelance or salaried), with web as the second skill. (My reading, open to correction.)

**Asked for:** a full, modern redesign. Progressive scroll animation: a PC appears and its screen shows each web project, with the details at its side; further down a phone replaces the PC and does the same for the apps. Skills and information. Contact at the bottom, contact button at the top. Everything existing may be erased.

## Page

1. **Opening:** name, "Développeur mobile et web", one line, contact button that stays visible.
2. **Computer** (pinned): rises and opens, then Marc Nicolas Architectures, switup.com, pocketmuseum.art. Each page scrolls inside the screen; name, role, technologies and link change beside it.
3. **Handover:** the computer recedes as the phone comes forward.
4. **Phone** (pinned): Switup, Storya, PocketMuseum, 3 or 4 real screens each, store links. The background takes each app's colour.
5. **Skills:** mobile, web, backend, each tied to the projects that used it. No percentages.
6. **Contact:** large email link, GitHub.

## Rules

- PocketMuseum the app is marked "Bientôt disponible", with no store links.
- Small screens: details under the device.
- Reduced motion: static version, every project readable without pinned scenes.
- Text in French. Only claims found in the projects' own repositories. No client prices or user numbers.
- Sibling repositories are read only.

## Approaches

- **Pinned scenes driven by scroll position (chosen):** the visitor controls the pace, as asked.
- Animations that play once when a section appears: simpler, but not progressive.
- 3D models (Three.js): heavier on phones, and screenshots lose sharpness.

## Builder's calls

React and Vite stay; the router goes (one page). Devices are drawn in CSS, screens are WebP images. GitHub Pages deployment is unchanged. Nothing is pushed without Ugo's approval.
