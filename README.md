# For Siyu — A Christmas Wish

This standalone website follows the visual direction in the screenshots: forest-green and champagne-gold hero, cream letter and memory sections, envelope reveal, polaroid photo cards, and ten gift boxes.

## Run
Open `index.html` in a browser, or deploy the whole folder to any static host.

## Music
The site attempts audible autoplay as soon as it opens. Browsers may block audible autoplay until a user gesture; the page does not show a tap-to-hear prompt or music control and does not bypass browser policy.

## Add real photos
Place 5–10 images in `assets/photos/`. In `script.js`, set the `file` property on each object in `data.memories` to its filename, e.g. `file: "first-date.jpg"`. Update the title, caption, and meta fields with your actual dates and places.

## Personalise copy
Edit `data.letter`, `data.gifts`, `data.jokes`, and `data.quiz` in `script.js`. Replace all bracketed inside-joke and quiz placeholders with your own real details. The first quiz answer is currently marked as correct; update each `correct` index (0, 1, or 2) to match your real answer.
