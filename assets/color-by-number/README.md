# Color by Number pictures

Add your 10 PNG, JPG, or WebP image files to this folder. The current `manifest.json` expects:

- `picture-01.png`, `picture-02.png`, and `picture-07.png` through `picture-10.png`
- `picture-03.jpg` through `picture-06.jpg`

You can keep different filenames or add titles by editing the matching `file` and `title` entries in `manifest.json`. Use simple filenames without folders. Images can be any size; the game center-crops each one to a square, converts every pixel of a 64 × 64 grid into a color-number tile, and reveals the 64 × 64 pixel art as you color it.

Run the arcade through VS Code Live Server or another local web server so the game can read the manifest and image files.
