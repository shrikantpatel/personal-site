# CLAUDE.md

Guidance for Claude when working on Shrikant Patel's personal site. Read this before making changes.

## Project

- Astro 5 static site. Source in `src/`, build output in `dist/` (git-ignored).
- Live target: `https://patelshrikant.com` (custom domain, see `public/CNAME`). Until DNS is switched, the project URL is `https://shrikantpatel.github.io/personal-site/`, which needs a base path. Do not add a base path unless asked.
- Repo: `https://github.com/shrikantpatel/personal-site`, branch `main`.
- Deploy: pushing to `main` runs `.github/workflows/deploy.yml` (GitHub Pages, source = GitHub Actions).

## Commands

```sh
npm install
npm run dev      # http://127.0.0.1:4321
npm run build    # must pass before committing
```

## Layout

- `src/config.ts`: `SITE` (name, `githubUsername` = `shrikantpatel`, email) and `NAV` links.
- `src/layouts/Layout.astro`: header, footer, and all global CSS (design tokens, cards, buttons, prose, badges).
- `src/pages/`: `index.astro` (home), `about.astro`, `projects.astro`, `search.astro`, `blog/index.astro`, `blog/[...slug].astro`.
- `src/lib/repos.ts`: fetches public, non-fork, non-archived GitHub repos for `SITE.githubUsername`. Used by Projects and Search.
- `src/content/blog/*.md`: blog posts (Astro content collection, schema in `src/content.config.ts`).

## Blog posts

Each post is one Markdown file named after its URL slug (lowercase, hyphenated). Frontmatter:

```yaml
---
title: "Post title"
pubDate: 2026-12-19
description: "Optional one-line summary"   # optional
category: technical                        # technical | general
draft: false                               # optional; drafts are hidden
---
```

- `category` must be `technical` or `general`. It drives the filter buttons and badges on the blog index. Default is `technical`.
- Write body content in Markdown. Raw HTML is allowed (the imported posts contain HTML).
- When Shrikant gives a topic or draft, Claude should choose the category, pick a slug, write the frontmatter, and tidy the prose, then show him the file before committing.
- Keep his voice: first person, practical, specific. Do not invent facts, metrics, employers, or dates he has not given.

## Resume and work documents

- The personal site has no resume page. Shrikant's work resume is kept outside this repo, so do not add a resume page, PDF or link back to this site unless he asks.
- Do not put work-related documents, credentials or company details in this repo.

## Projects

Projects come from GitHub automatically. To feature or hide one, change the repo on GitHub (topics, description, archive). Do not hard-code project cards unless asked.

## Search and home-page chips

Home-page skill chips in `src/pages/index.astro` link to `/search/?q=<term>`. The search page matches whole words across repo names/descriptions/languages/topics and blog post text. When adding a chip, confirm the term returns results.

## Design

- Keep the existing look: CSS variables in `Layout.astro`, gradient accent (`--grad`), cards with `var(--card)`, pill buttons (`.btn`, `.btn-primary`), eyebrow labels, and the `rise` page-entrance animation.
- Support both light and dark themes through the existing variables. Do not hard-code colours in page files.
- Respect `prefers-reduced-motion` for any new animation.
- Prefer small, scoped `<style>` blocks in a page for page-specific styling, and move shared patterns into `Layout.astro`.
- No new external fonts, scripts, or trackers without asking.

## Git and attribution

- Commit author must be `shrikantpatel` (global git config). Email in commits: `4107205+shrikantpatel@users.noreply.github.com`. Do not use `spatel-clgx` anywhere, and do not put Shrikant's work email in commits.
- Do not commit or push unless Shrikant asks. Show `git status` and a short summary first.
- Never force-push unless Shrikant explicitly asks.
- Never commit `node_modules/`, `dist/`, `.env*`, or secrets.

## Before finishing a change

1. `npm run build` passes.
2. Check the affected pages (dev server or built `dist/`).
3. Report what changed and anything that still needs Shrikant's input (e.g., DNS, Pages settings, placeholder text).
