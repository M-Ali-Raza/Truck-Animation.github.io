# Animated Bus Scene

A looping road scene with a bus, parallax scenery and night lights. The sky follows the real time of day and the scenery follows the season, using only CSS and a small script.

**Live demo:** https://m-ali-raza.github.io/Truck-Animation.github.io/ · try `?time=night&season=winter`

## Features

- Sky changes by time of day: morning, day, evening, night
- Scenery changes by season (winter, spring, summer, autumn) from the current month
- At night the bus windows and headlight glow and the scene darkens
- Seamless scrolling: scenery and road are strips of tiles, and every second tile is mirrored so the image edges always match
- Parallax: scenery moves slower than the road; wheels spin at a speed matched to the road
- Responsive: sized from the screen height and the bus width, with the lights and wheels placed as percentages of the bus image
- Sound is opt-in with a toggle (browsers block autoplay)
- Demo override through the URL: `?time=morning|day|evening|night` and `&season=winter|spring|summer|autumn`
- Respects `prefers-reduced-motion` for the bus shake

## Tech

HTML5, CSS3 (custom properties, container query units, `mask-image`), vanilla JavaScript.

## Run it

```bash
git clone https://github.com/M-Ali-Raza/Truck-Animation.github.io
cd animated-bus
npx serve .     # or open index.html
```

The page needs these image and audio files next to `index.html` (names are set at the top of `style.css`):

```
bus.png, wheel image, road image, four season images,
four sky images (morning, day, evening, night), sound.mp3
```

## How it works

`script.js` only sets two attributes on the scene, `data-time` and `data-season`. The CSS chooses the images and shows or hides the lights from those attributes. A lookup table replaces what used to be four copy-pasted blocks of `if` statements.

For the scrolling strips, the script fills a strip with enough tiles to cover the screen, measures one tile and animates the strip by exactly two tiles' width, then repeats, so there is no visible jump.

## Project structure

```
index.html   scene markup
style.css    images, layout, lights and animations (all filenames in :root)
script.js    season and time logic, tile strips, sound toggle
```

## What I learned

- Why duplicate `id` attributes break `querySelector` (only the first element lit up in the original)
- Building seamless loops with mirrored tiles when artwork was not made to tile
- Positioning overlays with percentages of an image instead of pixel offsets

## Asset credits and licenses (important)

TODO: record the source and license of **every** image and sound. Before publishing, check:

- Stock-photo previews (for example images downloaded from stock sites) are usually not licensed for reuse
- Photos or logos of real products (for example a wheel with a car maker's logo) can raise trademark issues. Prefer generic wheels or your own drawings
- Prefer CC0 or openly licensed art (Openclipart, Kenney, Pixabay), and credit authors where required

## License

Code is MIT (see `LICENSE`). Artwork and sound keep their own terms.
