# The Louisian website prototype

A responsive React/Vite editorial publication prototype. Run locally with `pnpm dev`; create a production build with `pnpm build`.

## Editorial content and assets

Sample story records are centralized in `src/App.tsx` in the `items` array. Titles, section labels, story summaries, placeholder status and routes can be replaced there with verified publication material. Story photography is optional and currently omitted: the earlier generated stand-ins were removed from prominent editorial layouts to avoid a generic or synthetic look. When approved publication photographs are available, add the asset path to the story's optional `image` field; the photo component will render it with an illustrative caption that should be replaced with an accurate credit/caption.

The issue cover, issue details, editorial-board note, About copy, article text and contact details remain explicitly marked as placeholders. The contact form does not connect to a backend and does not claim to send a message.

The masthead keeps a neutral crest-asset slot. The supplied brief referenced an official gray/silver Louisian crest and separate technical/design specifications, but those files were not included. No substitute or redrawn crest is used. Replace the slot with the publication's original, approved crest without altering it. The live-text wordmark remains separate.

Routes are declared in `public/manus-routes.json` and implemented in `src/App.tsx`.
