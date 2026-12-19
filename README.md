# Lin Khant Min Maung — Portfolio (Next.js)

Next.js 15 (App Router) + TypeScript. No UI libraries; plain CSS.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before you deploy

1. Put your photo at `public/images/me.jpg` (a placeholder is included).
2. Set your real domain in `data/content.ts` (`site.url`) so share previews work.

## Editing content

All text, projects, skills and links live in `data/content.ts`.
Add a project by adding an object to the `projects` array.

## Deploy

Push to GitHub and import into Vercel (zero config), or run `npm run build`.
