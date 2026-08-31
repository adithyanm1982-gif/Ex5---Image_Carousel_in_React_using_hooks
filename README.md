# Image Carousel (React + Vite)

A hooks-based image carousel: autoplay with pause-on-hover, arrow and swipe
navigation, keyboard support, and a progress rail with per-slide captions.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Structure

```
src/
  components/
    Carousel.jsx     # the carousel itself — all hooks logic lives here
    Carousel.css
  data/
    slides.js         # image URLs + captions, edit this to swap content
  App.jsx
  App.css
  main.jsx
  index.css           # design tokens (colors, fonts)
```

## Notes

- Images are pulled from Lorem Picsum (real photography, stable IDs) so the
  project runs immediately with no API keys. Swap the `src` values in
  `src/data/slides.js` for your own images whenever you're ready.
- `Carousel` takes `slides` (array of `{ id, src, location, note }`) and an
  optional `autoplay` boolean prop.
