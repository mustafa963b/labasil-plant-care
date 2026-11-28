# La Basil Private Garden

Customer entry: https://labasil.com/pages/plant-care

Arabic mobile-first plant care experience for La Basil's existing QR tags. The branded Zid page embeds the static garden; renderer source remains in this repository. Published old guide entry redirects to the branded address. Shared cards use `?plant=zz` on the branded URL.

## Experience

- Original 28 reviewed care cards, 28 FAQs, six symptom inspection prompts and real store photos preserved.
- Forest green and champagne identity using the original La Basil logo.
- Photo-to-card transition with immediate fallback, touch-friendly controls and reduced-motion support.
- Interactive educational light scenes and soil-watering/drainage diagrams. Separate water-grown care. Diagrams are not measurements or diagnoses.
- Optional saved plant and nickname in browser local storage. No account, automatic reminders or care telemetry.
- Original WhatsApp link and customer-copyable help message.

Care data and original logic remain in plants.js and app.js; new experience is in garden.css and garden.js. index.html is the live entry; garden.html is also used by the branded store embed. No build dependencies required. Run `node server.cjs` locally.

## Publication and preservation

GitHub Pages publishes main from the repository root. Zid page slug: plant-care. Customer URL: https://labasil.com/pages/plant-care

Existing QR URL and title remain https://qrlynx.link/@labasil-qr-code and Labasil | لابيزل. The seven original link labels, URLs, order and enabled states were preserved. Only the appended eighth care link now points to the branded address. No tag reprinting is required for the existing dynamic QR.

## Verification

Node syntax checks passed. Desktop and 390px mobile layouts reviewed. Checked plant selection, search, soil decision helper, light states, finite watering animation, water-grown care, local save/reload, symptom guidance and reduced-motion behavior. Compared original seven public QR links with their previous raw URLs: unchanged. A physical printed tag was not rescanned. No Lighthouse or field Core Web Vitals score is claimed.

Sources are linked in each original card and footer: RHS, university extension services and ASPCA. Care content reviewed 2026-11-28. Unknown species remain identification-assistance cards.
