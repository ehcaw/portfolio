# portfolio v2

TanStack Start, prerendered, on Cloudflare Workers. Separate from the Next.js site in the
repo root: it has its own dependencies and the root build ignores this folder.

    npm install
    npm run dev        # http://localhost:3001
    npm run build
    npm run deploy     # needs `npx wrangler login` first

One page at three lengths. Each entry has a sentence (`line`), a paragraph (`more`) and the
detail (`how`, `stack`, `shots`). The reading times are counted from the copy.

- `src/content.ts`: all the copy. `/#dashi` links to the page with Dashi unfolded.
- `src/images/`: web-sized copies of the originals in `../public`.
- `src/styles.css`: colours are the variables at the top, day then night.
