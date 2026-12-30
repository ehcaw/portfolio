# portfolio v2

TanStack Start, prerendered, on Cloudflare Workers. Separate from the Next.js site in the
repo root: it has its own dependencies and the root build ignores this folder.

    npm install
    npm run dev        # http://localhost:3001
    npm run build
    npm run deploy     # needs `npx wrangler login` first

CI deploys from `main` on every push that touches `v2/` (`.github/workflows/deploy-v2.yml`);
pull requests just typecheck and build. One-time setup for the repo's secrets:

    gh secret set CLOUDFLARE_API_TOKEN      # "Edit Cloudflare Workers" API token
    gh secret set CLOUDFLARE_ACCOUNT_ID     # from `npx wrangler whoami`

    # The font is 51 KB as base64 and a GitHub secret maxes out at 48 KB, so
    # it's split into two halves and reassembled by the workflow.
    base64 -i public/fonts/GeneralSans-Variable.woff2 | tr -d '\n' > /tmp/font.b64
    split -n 2 /tmp/font.b64 /tmp/font.part.
    gh secret set FONT_B64_1 < /tmp/font.part.aa
    gh secret set FONT_B64_2 < /tmp/font.part.ab

The font is General Sans. Its licence allows hosting it on this site but not sharing the file,
so it isn't in git. On a fresh clone, download it from https://www.fontshare.com/fonts/general-sans
and put `GeneralSans-Variable.woff2` in `public/fonts/`. `npm run deploy` stops if it's missing.

One page. Each entry has a sentence (`line`) and opens to show `more`, `stack` and `shots`.

- `src/content.ts`: all the copy. `/#dashi` links to the page with Dashi unfolded.
- `src/images/`: web-sized copies of the originals in `../public`.
- `src/styles.css`: colours are the variables at the top, day then night.
