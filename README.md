# love u danie (Danie's Arcade)

Plain HTML/CSS/JS web app that works OFFLINE after the first visit (service worker + manifest).

## Publish on GitHub Pages
1. Create a new repo on github.com (e.g. `danies-arcade`).
2. Upload ALL files in this folder, with index.html at the top level of the repo.
3. Settings > Pages > Source: "Deploy from a branch" > `main` / `(root)` > Save.
4. After ~1 minute: https://YOUR-USERNAME.github.io/danies-arcade/

## Install on the phone (works offline)
1. Open the link in Chrome on Android, and stay online until the page has fully loaded once (~15 MB gets saved).
2. Chrome menu (3 dots) > "Add to Home screen" / "Install app". It installs as "love u danie" with the arcade icon.
3. Done. Turn on airplane mode to test: it still opens and plays.

## When you change any file
Open `sw.js` and change `const VERSION = 'v1'` to `'v2'` (and so on). Also add any NEW files to the FILES list.
Otherwise phones keep showing the old saved copy.

## Note
`songs/song.mp3` is copyrighted music. Remove it (and its entry in `songs/manifest.json`) if the repo is public.
`songs/my-song.mp3` is not listed in the manifest, so it is not saved for offline use.
