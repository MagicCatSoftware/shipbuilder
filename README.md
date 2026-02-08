# ShipBuilder UI (Vue 3 No-Code MVP)

This is the UI/editor portion of ShipBuilder:
- Canvas renders a DOM tree from a JSON blueprint (no code editing)
- Inspector edits props/styles
- Flows tab creates no-code logic (actions) attached to triggers (click)
- Compile exports the blueprint JSON (your backend compiler will package it with runtime + Express server)

## Run
npm install
npm run dev

## Next steps (what to add)
- Drag/drop reordering + nesting (Tree and Canvas)
- Full CSS property catalog with type-safe editors
- Visual flow graph editor (conditions, branches, errors)
- Data Attachments UI (collections/filters) + permissions model
- Export pipeline: write /dist app with:
  - /server Express + generated endpoints
  - /client runtime + blueprint
