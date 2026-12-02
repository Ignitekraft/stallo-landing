# Stallo landing page

The Stallo marketing site is a static React page built with Vite. Its product preview uses illustrative sample content and does not connect to merchant data.

## Development

```sh
npm install
npm run dev
```

## Validation and production build

```sh
npm test
npx tsc --noEmit -p tsconfig.app.json
npm run build
```

The production output is written to `dist/` and can be deployed through the existing Vercel project.
