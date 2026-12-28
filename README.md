# Bella Assiut demo store

Static site, no build step: open `index.html`. Works on GitHub Pages.

- Data: `assets/js/data.js` (130 products, 117 with prices; prices from Bella's current online menu, checked 28 Dec 2026). `ask: true` items show «اسأل عن السعر» and open WhatsApp/call to ask.
- Store settings in `data.js` → `store`: WhatsApp 201556748887 (orders), call +201286768885, `instapay` and `vodafoneCash` empty until the client gives them.
- Ordering: cart → checkout (delivery or pickup, cash / InstaPay / Vodafone Cash) → opens WhatsApp to Bella with the full order. WhatsApp and call are always two separate buttons.
- Intro: logo badge pops, "Bella!" writes itself stroke by stroke, then the store. Plays once per browser session, skipped with reduced motion.
- Floating liquid-glass bottom bar: blur + saturation, sliding lens, shrinks while scrolling down.
- Arabic/English, light/dark, PWA (manifest + service worker).
- Photos: Bella's own menu photography and Instagram posts.

Questions for Bella before going live: delivery fee and areas, InstaPay/Vodafone Cash details, prices of the new items, whether the 2024 photo shown for tiramisu is right, original logo file and high-res photos.
