---
title: 'How this site runs for $0'
description: 'Astro for static HTML, GitHub for the code, Cloudflare for hosting. Push to main and the site updates in a couple of minutes.'
date: 2026-12-13
tags: ['astro', 'cloudflare', 'devops']
---

A portfolio changes a few times a month. It does not need PHP, a database or a server running all year. So this site is plain static HTML, and hosting it costs nothing.

## The stack

| Part | Tool | Cost |
|---|---|---|
| Site generator | [Astro](https://astro.build) | $0 |
| Code | GitHub | $0 |
| Hosting & CDN | Cloudflare Workers (static assets) | $0 |
| Deploys | Cloudflare's GitHub integration | $0 |

## How a change goes live

```bash
# edit a project or write a post
git add .
git commit -m "Add new project"
git push origin main
# Cloudflare builds and deploys in ~2 minutes
```

Cloudflare watches the `main` branch, runs `npm run build`, and publishes the `dist/` folder to its edge network.

## Why Astro

- It ships **zero JavaScript by default**. Pages are fast because there is almost nothing to load.
- Blog posts are Markdown files in the repo, with code highlighting built in.
- Content lives in typed data files, so adding a project means editing one object, not a template.

## What I would add next

Live model demos fit well here: a Gradio app on Hugging Face Spaces can be embedded in a project page without touching the hosting setup.
