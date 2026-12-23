# FLUENT — Your personal English academy

Starter PWA for personal British-English study, designed mobile-first for iPhone.

## Run locally
1. Install Node.js 20+.
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. For production: `npm run build`.

## Publish on GitHub Pages
1. Create a repository named `FLUENT`.
2. Upload the contents of this folder to the repository root.
3. In `vite.config.ts`, keep `base: '/Fluent/'` because your repository URL is `https://gaby-85.github.io/Fluent/`. For a user-site repository named `USERNAME.github.io`, change it to `base: '/'`.
4. The included `.github/workflows/deploy.yml` builds and deploys the `dist` folder automatically when you push to `main`. In GitHub, open Settings → Pages and select **GitHub Actions** as the build and deployment source.
5. Open the published URL in Safari on iPhone, tap Share → Add to Home Screen.

## Important voice limitation
Speech recognition uses the browser's Web Speech API when available. iOS Safari/PWA support and offline behaviour are not guaranteed. If it is unavailable, the speaking screen allows typed answers. Speech synthesis uses an installed system voice and may not offer a British voice on every device. Test on the target iPhone before relying on voice practice.

## Data and privacy
Progress is stored locally in IndexedDB. Export a JSON backup from Profile before clearing browser data or changing devices. The app does not upload learning progress to a server. Browser speech recognition may use Apple/browser-provided services; FLUENT cannot guarantee on-device processing.

## Current prototype scope
The UI, navigation, local progress, backup/restore, lesson preview and speech interface are implemented. The sample teacher feedback is scripted and is not generative AI. Course content is a starter sample; the full A2–B2 curriculum, robust answer evaluation, spaced repetition and complete lesson library still need to be authored and tested.
