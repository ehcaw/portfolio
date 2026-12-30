# portfolio v2

TanStack Start, prerendered, on Cloudflare Workers. Separate from the Next.js site in the
repo root: it has its own dependencies and the root build ignores this folder.

    npm install
    npm run dev        # http://localhost:3001
    npm run build
    npm run deploy     # needs `npx wrangler login` first

The font is General Sans. Its licence allows hosting it on this site but not sharing the file,
so it isn't in git. On a fresh clone, download it from https://www.fontshare.com/fonts/general-sans
and put `GeneralSans-Variable.woff2` in `public/fonts/`. `npm run deploy` stops if it's missing.

One page. Each entry has a sentence (`line`) and opens to show `more`, `stack` and `shots`.

- `src/content.ts`: all the copy. `/#dashi` links to the page with Dashi unfolded.
- `src/images/`: web-sized copies of the originals in `../public`.
- `src/styles.css`: colours are the variables at the top, day then night.
