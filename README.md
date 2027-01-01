# alterbytelabs-home

The home page of AlterByte Labs: what it is and what it makes. Same look as the blog
(`../alterbytelabs-blog`). Astro + Tailwind.

```bash
pnpm install
pnpm build && pnpm preview   # http://<server-ip>:10002
```

A product is one entry in `src/data/products.ts`; its screenshots are PNG files in
`src/assets/shots/<slug>/`. They are copies: update them here when a product changes.

## Deploy

`./scripts/deploy.sh` publishes to GitHub Pages at https://alterbytelabs.com. It does not
push the source: use `git push` for that.
