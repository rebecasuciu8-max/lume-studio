# LUMÉ STUDIO — Photography Portfolio

A responsive React + Vite photography portfolio for weddings, baptisms, birthdays, individual sessions, events and automotive photography.

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install` once.
5. Run `npm run dev` and open the local address printed by Vite.

## Build
```bash
npm run build
npm run preview
```

## Features
- Home, Portfolio, About, Contact and custom 404 pages
- Responsive layout and navigation
- Portfolio category filters and search
- Original-color reveal on hover, focus or tap; photographs are black-and-white by default
- Favorites saved with localStorage
- Contact form validation
- Direct phone, email and Instagram links
- Dedicated automotive photography section, including official photographer credit for Oradea Cars Vibes

## Photographer-owned photographs
Only the four photographs supplied by Rebeca are included. They are imported from `src/assets/photos/` so Vite bundles them reliably for local preview and deployment. No stock or third-party portfolio photographs are used.

To add a photograph, place the original image in `src/assets/photos/` and import it in `src/data/photos.js`.

## Contact information shown on the website
- Szabo Rebeca
- 0773324312
- rebecasuciu8@gmail.com
- Instagram: @rebecaszabo.ph

## GitHub Pages
The app uses HashRouter for static-host compatibility. Set `base` in `vite.config.js` to `'/YOUR-REPOSITORY-NAME/'` if needed, then build and publish the `dist` folder with GitHub Pages.


## Separate portfolio collections
The Portfolio page is a collection index. Each category opens its own page:
- `/portfolio/weddings`
- `/portfolio/baptisms`
- `/portfolio/birthdays`
- `/portfolio/individual-sessions`
- `/portfolio/events`
- `/portfolio/car-photography`

Only photographs supplied by the photographer are displayed. Empty collections show a preparation message until original photographs are added.

## Photographer logo
The supplied signature logo is included as a white transparent PNG at `public/images/rebeca-signature-white.png`.

## Original photograph proportions
Portfolio gallery images use their natural width and height. They are not cropped or forced into a fixed aspect ratio.


## Baptisms collection
The Baptisms portfolio now contains 17 original photographs supplied by Rebeca.
Files are stored in `src/assets/photos/` and are referenced by the Baptisms category.
Original image files are copied byte-for-byte; no resizing, cropping, or recompression is performed.


## Birthdays & Milestones collection
The Birthdays & Milestones portfolio contains 9 original photographs supplied by Rebeca.
Files are stored in `src/assets/photos/` and are displayed in their own collection page.
Original files are copied byte-for-byte; no resizing, cropping, or recompression is performed.


## Individual Sessions collection
The Individual Sessions portfolio contains 7 original portrait photographs supplied by Rebeca.
Files are stored in `src/assets/photos/` and are displayed in their own collection page.
Original files are copied byte-for-byte; no resizing, cropping, or recompression is performed.


## Sky Events collection
The former Events category has been renamed to Sky Events.
The Sky Events collection contains 3 original night-sky photographs supplied by Rebeca.
The collection route is `/portfolio/sky-events`.
Original files are copied byte-for-byte; no resizing, cropping, or recompression is performed.


## GitHub Pages deployment
This project is configured for the repository `lume-studio`.
The project site URL will be `https://YOUR-GITHUB-USERNAME.github.io/lume-studio/`.
The `.github/workflows/deploy.yml` workflow builds the Vite app and deploys `dist` when changes are pushed to `main`.
For GitHub Free, the repository must be public.

## Before using GitHub Pages
GitHub Pages is suitable for showcasing a class project or portfolio. GitHub does not allow using it as free hosting for a site primarily operated as an online business or to facilitate commercial transactions. For a permanent client-acquisition/business website, use a host whose terms cover that purpose.
