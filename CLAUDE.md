# Greentime Wayfinding site

The source for Greentime's AI Wayfinding site (https://wayfinding.greentime.ai). Plain static HTML and CSS in `public/`, no build step. A Cloudflare Worker (settings in `wrangler.jsonc`, account: greentimeai@gmail.com) publishes the `main` branch automatically on every push.

## How it's organized

- `public/index.html`: the landing page, "AI Wayfinding," with three ways in and "Why wayfinding?"
- `public/doors/`: "What do you want to protect?" Greentime's five commitments as doors, using the exact questions from greentime.ai/our-team.
- `public/thinking/`: the journey "Protecting human thinking," one folder per stop: start (`index.html`), memory, persistence, judgment, creativity, and lookout.
- `public/assets/journey.js`: runs the journey pages. What people type is saved in their own browser only, so the Lookout can give it back. Nothing is sent.
- `public/_redirects`: forwards the old review address, `/new/`, to the site.
- The version from before the December 30, 2026 rebuild is saved as the git tag `before-december-rebuild`.
- `public/assets/site.css`: styles for the 404 page. The other pages carry their own styles. Brand: paper #F9F2DC, green #2A7B4E, forest #465E30, gold #E6CA4B, Open Sans with Caveat for handwritten accents.
- `public/assets/img/`: Greentime watercolor art, resized for the web.


## Rules

- Every page has a way back to www.greentime.ai (the Wix site keeps Home, About, Work with us, and Contact).
- Everything is free and open, with no login. Optional accounts may come later for Watershed Intelligence teachers; the open version must always work without them.
- The 3x3 Wayfinding matrix is not an entry point. It appears later, as a map of where a learner has been.
- Link out to the thinkers we draw on and cite them inline. Never invent cases or scenarios.
- Andrew and Michael review before anything client-facing changes.
