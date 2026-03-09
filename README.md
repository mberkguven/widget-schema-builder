# Schema Type Creator

A lightweight Next.js app to visually build widget fields and generate:

- `schema.json`
- `type.ts`

## What it does

- Build root and nested fields in a three-column UI
- Generate `schema.json` and `type.ts` together
- Import an existing schema JSON and rebuild the field editor state
- Validate generated data against legacy-compatible rules
- Copy outputs with one click

## Quick workflow

1. Enter a widget type name.
2. Add root and nested fields in the Interactions panel.
3. Click `Generate`.
4. Copy `schema.json` and `type.ts` from the output panels.
5. Optionally paste a schema into the schema panel and click `Load Schema`.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` start development server
- `npm run build` create production build
- `npm run start` run production build
- `npm run lint` run ESLint
