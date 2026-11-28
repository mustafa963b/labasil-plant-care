# La Basil — Plant Care

Public Arabic plant care guide for existing La Basil QR tags.

Live URL: https://mustafa963b.github.io/labasil-plant-care/

## Experience

- 28 searchable care cards, including grouped colour variants and two identification help cards.
- 28 FAQs and six symptom inspection prompts.
- Soil/drainage decision helper; separate water-grown and orchid handling.
- Shareable plant links, e.g. `#plant/zz`.
- Optional single saved plant in this browser's local storage. No automatic reminders or care telemetry.
- Existing La Basil WhatsApp business link; message text is copied for the customer to paste and send.
- Original published store photos where appropriate; no newly generated plant imagery.

The silver-blue plant and the plant in the gold planter are routed to identification assistance because the reference catalogue records identification uncertainties. The original store product information is not modified.

## Maintenance

Edit `plants.js` for plant cards and references, `app.js` for FAQs and behaviour, and `style.css` for presentation. Keep instructions matched to the actual species and planter construction. Grouped varieties share general care; unusual cultivars and unknown planters require individual advice.

Sources are linked in each card and the footer: RHS, university extension services, and ASPCA for pet safety verification. Content reviewed 2026-11-28.

## Publication

GitHub Pages publishes `main` from the repository root. `.nojekyll` disables Jekyll processing. Only the static HTML/CSS/JS are required.

Existing QRLynx page: https://qrlynx.link/@labasil-qr-code

One care-guide link was appended. The seven existing link names, URLs, order, enabled states and page slug were preserved. The public page was checked after saving. A physical tag was not rescanned during implementation.

## Verification

- JavaScript syntax checked with Node.
- Live public deployment opened in Chrome.
- Desktop and 390 px mobile screenshots reviewed.
- Arabic alias search, opening a plant card, water-grown filter and dry/top-wet/closed-planter decision paths checked.
- Original seven QRLynx link labels and raw hrefs compared with the public result; all unchanged.

Run locally with `node server.cjs`, then visit http://127.0.0.1:4173. No build or dependency install required.

