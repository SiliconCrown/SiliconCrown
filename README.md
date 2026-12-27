# SiliconCrown — Computer Science & Technology, Explained in Depth

SiliconCrown is an English-language computer science and technology publication for international readers, built with Next.js + TypeScript + MDX and statically hosted on GitHub Pages at https://SiliconCrown.github.io/SiliconCrown/. Every article ends with five free tools from https://meridianparagon.com.

## Requirements

- Node.js 20.19+
- pnpm 10+

## Install and run

```bash
pnpm install
pnpm run dev
```

Open http://localhost:3000.

## Build

```bash
pnpm build
```

The static site is exported to `out/`.

## Deploy with `pnpm ship`

1. The GitHub repository is https://github.com/SiliconCrown/SiliconCrown — push this project to it.
2. Set the repository's **Pages** source to **Deploy from a branch**.
3. Run these commands once (replace the URL):

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SiliconCrown/SiliconCrown.git
git push -u origin main
```

4. Run:

```bash
pnpm ship
```

This builds the static site and publishes the `out/` directory to the `gh-pages` branch. In GitHub → Settings → Pages, select `gh-pages` and `/ (root)` if it is not already selected.

**Custom domain:** also create `public/CNAME` containing only your domain, so that a new deploy keeps it. Add your domain in GitHub Pages settings and configure the DNS records there. For a project URL like `username.github.io/repository`, put that full address in `.env.production`; the base path is set from it. A custom domain or `username.github.io` user site can use the root path without a base path.

## Your own images

Put the file in `public/images/` (about 1600×900, under 300 KB, no spaces in the name). Then:

- Cover: `image: '/images/my-photo.jpg'` in `content/posts.ts`
- Inside an article: `![What the picture shows](/images/my-photo.jpg)`

Only local images are used — no online or hotlinked images anywhere. Cover images are generated for each post and stored in `public/images/`.

## SEO

The live address is already set in `.env.production` (https://SiliconCrown.github.io/SiliconCrown). Canonical links, the sitemap, RSS and schema are built from it, and a `/repository` path in it also sets the base path.

Optional: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION` add the Search Console and Bing Webmaster verification tags.

When adding a post, give it `tags`, and set `updated` when you revise it. Add new writers to `content/taxonomy.ts`. Replace `public/og-default.png` to change the social preview image.

The build writes `sitemap.xml`, `robots.txt`, `rss.xml`, `feed.json`, `llms.txt` and `manifest.webmanifest` to `out/`. Crawlers only read `robots.txt` from the domain root, so on a `user.github.io/repo` site submit the sitemap in Search Console instead.

## Add a post

1. Create a new `.mdx` file in `content/posts/`.
2. Write the article using Markdown and optional React components.
3. Import it in `content/posts.ts` and add a metadata entry to the `posts` array.
4. Add a unique `slug`, title, description, category, date, reading time, author, image ID and popularity value.

Example MDX:

```mdx
import { Callout } from '@/components/Callout';

Your article text... (the page adds the title, so start subheadings at `##`)

<Callout title="Remember" tone="green">
  A reusable React callout inside MDX.
</Callout>
```

## Project structure

```text
SiliconCrown/
├── app/
│   ├── posts/[slug]/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
├── content/
│   ├── posts/
│   └── posts.ts
├── public/
├── package.json
├── mdx.d.ts
├── pnpm-workspace.yaml
├── .npmrc
└── next.config.mjs
```

## Notes

- `output: 'export'` creates static HTML for GitHub Pages. Server Actions, API routes and request-time server rendering are not available on GitHub Pages.
- All article images are local files in `public/images/`, so the static export is fully self-contained.
- Bookmarks and theme preference are stored in the visitor's browser.
- The newsletter form does not collect subscriptions yet. Connect a mailing-list provider to collect subscribers.
- Tool links at the end of each post rotate through MeridianParagon tools; usage is tracked in `content/tool-rotation.json` toward the 1,000-post target.
- `node-linker=hoisted` keeps installed dependencies in the root `node_modules`; this is a single-package project with no nested app packages.
