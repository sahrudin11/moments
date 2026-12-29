# Moments — static photo journal

A simple Next.js photo gallery configured for static export and Vercel deployment.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Add your photos

1. Put image files inside `public/memories/` (you can organize them into year folders).
2. Open `src/data/memories.ts`.
3. Add one entry per image, using a URL path that starts with `/memories/`:

```ts
{
  id: 1,
  src: "/memories/2025/beach-day.jpg",
  title: "A day by the sea",
  date: "2025-08-17",
  location: "Bali",
},
```

The `date` should use `YYYY-MM-DD`. `location` and `description` are optional. The gallery groups photos by year and sorts newest first.

## Build

```bash
npm run build
```

Next.js exports the static site into the `out/` directory.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Keep the framework preset as **Next.js**.
4. Build command: `npm run build`.
5. Output directory: `out` (Vercel may detect this automatically).
6. Deploy.

No environment variables are required.

## Notes

- Images are served as static assets from `public/`; no API or database is used.
- `next.config.ts` enables `output: "export"` and unoptimized images for static hosting.
- For best performance, resize very large originals and use WebP or AVIF where practical.
- The site is public when deployed to a public Vercel URL. Do not put private photos in the repository unless you are comfortable making them publicly accessible.
