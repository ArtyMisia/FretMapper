# FretMapper

FretMapper is a browser-based ear and position trainer for guitar, bass,
ukulele, and piano. It generates instrument-like tones with the Web Audio API,
so training works entirely in the browser without an account or API key.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

## Build

```sh
npm run lint
npm run build
```

The GitHub Actions workflow deploys `dist/` to GitHub Pages whenever `main` is
updated. In the repository settings, set **Pages → Build and deployment →
Source** to **GitHub Actions** if it is not selected automatically.

## Privacy and scope

The published app has no backend, analytics, authentication, or external API
calls. Audio is synthesized locally by the browser. The source is provided as
a public demonstration; no license is granted unless one is added explicitly.
