# Grand Eat Out

A responsive, static restaurant website for Grand Eat Out in Tsakane. Built with HTML, CSS and vanilla JavaScript.

## Run locally

Install Node.js, then run `npm install` and `npm start`. Open http://127.0.0.1:4173.

## Browser checks

Run `npm test` with Microsoft Edge installed. The checks start a temporary local server and cover navigation, menu filters, item details, enquiries, contact forms, responsive layouts and reduced motion. Screenshots are saved to `test-results/`.

## Editing

- `index.html` contains page content and the enquiry dialog.
- `styles.css` contains design tokens, layouts, motion and responsive styles.
- `app.js` contains menu data, provisional prices, icons and interactions.
- `fonts.css` and `assets/` contain locally hosted fonts and photography.
- `server.cjs` serves the static files for local preview.

Forms demonstrate validation and success states locally. They send and store no data. WhatsApp, telephone, email and directions links open their respective external services.

## Brand and imagery

The supplied logo is `assets/Grand Eat Out logo.jpg`. It is displayed at its original aspect ratio in the header and footer. The floating contact button uses the locally hosted WhatsApp brand mark from Simple Icons.

Food and hospitality photographs are illustrative Unsplash stock images. Their IDs are `1555939594-58d7cb561ad1`, `1504674900247-0877df9cc836`, `1532550907401-a500c9a57435`, `1568901346375-23c9450c58cd`, `1544025162-d76694265947`, `1470337458703-46ad1756a187` and `1414235077428-338989a2e8c0`. Replace them with approved business photography when available. DM Sans and Playfair Display are distributed through Google Fonts. Interface icons use locally bundled Lucide-style SVG paths.
