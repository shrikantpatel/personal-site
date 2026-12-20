# personal-site

Personal site built with [Astro](https://astro.build), hosted on GitHub Pages at https://patelshrikant.com.

## Local development

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
```

## What to edit

- `src/config.ts`: name, description, GitHub username (drives the Projects page), navigation.
- `src/pages/index.astro`: home page text.
- `src/pages/about.astro`: about page text.
- `src/content/blog/*.md`: blog posts. Each file needs `title`, `pubDate`, and optional `description` and `draft` in its frontmatter.
- `public/CNAME`: custom domain for GitHub Pages.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. In the repo settings, set **Pages → Source** to **GitHub Actions**.
