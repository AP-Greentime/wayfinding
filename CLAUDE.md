# Greentime Wayfinding site

The source for Greentime's AI Wayfinding site (https://wayfinding.greentime.ai). Plain static HTML and CSS in `public/`, no build step. A Cloudflare Worker (settings in `wrangler.jsonc`, account: greentimeai@gmail.com) publishes the `main` branch automatically on every push.

## How it's organized

- `public/index.html`: the landing page. One question ("What do you want to protect?") and Greentime's five commitments as doors, using the exact questions from greentime.ai/our-team.
- `public/thinking/`: the human thinking door, the first module (cognition, for Shelburne Farms reviewers first). Six short pages in one file: start, memory, persistence, judgment, creativity, and lookout. Text follows the rule of three: three paragraphs, three sentences at most, with research in a callout after the story.
- `public/assets/thinking.css` and `thinking.js`: the lesson's styles and behavior. Nothing typed on the page is saved or sent.
- `public/assets/site.css`: shared styles. Brand: paper #F9F2DC, green #2A7B4E, forest #465E30, gold #E6CA4B, Open Sans with Caveat for handwritten accents.
- `public/assets/img/`: Greentime watercolor art, resized for the web.

- `public/new/`: the December 2026 rebuild, live for review and hidden from search engines (`noindex`). Landing page, five doors (`doors/`), and the journey "Protecting human thinking" (`thinking/`, one folder per stop). When Andrew and Michael both approve, move it to the root: replace `/new/` with `/` in the links and remove the `noindex` line.
- `public/assets/journey.js`: runs the rebuilt pages. What people type is saved in their own browser only, so the Lookout can give it back. Nothing is sent.

## Rules

- Every page has a way back to www.greentime.ai (the Wix site keeps Home, About, Work with us, and Contact).
- Everything is free and open, with no login. Optional accounts may come later for Watershed Intelligence teachers; the open version must always work without them.
- The 3x3 Wayfinding matrix is not an entry point. It appears later, as a map of where a learner has been.
- Link out to the thinkers we draw on and cite them inline. Never invent cases or scenarios.
- Andrew and Michael review before anything client-facing changes.
