# dgabka.com

My personal website — a static, terminal-themed site with a markdown blog.
Built with Astro, deployed on Cloudflare Pages.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # → dist/
```

Posts live in `src/content/blog/` as markdown files with frontmatter:

```yaml
---
title: Some title
date: 2026-05-27
tags: [foo, bar]
---
```
