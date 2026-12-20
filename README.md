# BLACKCLAP Film & Theatre Productions — Website

Static website for BLACKCLAP Film & Theatre Productions (Kurunegala, Sri Lanka).
Built with Astro and hosted on Cloudflare. Content lives in JSON files in this repository and is updated by the maintainer.

- Architecture, decisions and security notes: [`docs/TECHNICAL_DECISIONS.md`](docs/TECHNICAL_DECISIONS.md)
- What is done, what is pending, and the handover steps: [`docs/HANDOVER_CHECKLIST.md`](docs/HANDOVER_CHECKLIST.md)

## Stack

| Area | Choice |
|---|---|
| Framework | Astro 7 (static output, no server-side code) |
| Icons | `astro-icon` with `@iconify-json/simple-icons` |
| Hosting | Cloudflare Workers static assets (`wrangler.jsonc`, assets from `./dist`) |
| CI/CD | Cloudflare Workers Builds, triggered by every push to `main` |
| Content | JSON files in Git (one file per film / play / news post) |
| Editing tool | Decap CMS, **local use only** (the public `/admin` route is closed, see below) |
| Forms | Web3Forms (contact form and newsletter box) |

## Quick start (read this first)

`node_modules` is not stored in Git. Always install before running anything.

```bash
npm ci            # install exactly what package-lock.json says (requires Node.js 22+)
npm run dev       # http://localhost:4321
npm run build     # production build into ./dist  (expect: 29 page(s) built)
```

If you see `'astro' is not recognized`, you skipped `npm ci`.

## Project structure

```
public/
  admin/              Decap CMS files (index.html, config.yml, decap-cms.js) — local use only
  images/             site images (use lowercase file names)
  images/posters/     film / play posters
  _headers            security headers served by Cloudflare
  _redirects          redirects /admin and /admin/* to the home page in production
src/
  components/         Header, Footer, cards, detail pages, etc.
  data/
    films/*.json      one file per film (file name = URL slug)
    theatre/*.json    one file per production
    news/*.json       one file per news post
    settings.json     contact details + social links
    company.json      about / history / services / founder / team
    awards.js         builds the "N awards won" banner text from the data
    content.js        loads and sorts the JSON files, builds the awards list
    site.js           site name, navigation, form key
    home.js           home page tiles and featured items (code only)
  layouts/BaseLayout.astro
  pages/              routes (index, films, theatre, awards, gallery, news, about, team, contact, ...)
wrangler.jsonc        Cloudflare deployment config
```

## Updating content

The site owner does not have a GitHub account, so the **maintainer** updates content when the owner sends it
(for example by WhatsApp: title, year, festival, award, poster image).

**Option A — form editor on your own computer (no login needed):**

```bash
npm run dev          # terminal 1
npx decap-server     # terminal 2
# open http://localhost:4321/admin/index.html  → Login → edit → Publish
```
"Publish" only changes files on your computer. Then commit and push:

```bash
git status                       # check package-lock.json is NOT listed unless you changed dependencies
git add .
git commit -m "Add <what you added>"
git push                         # Cloudflare rebuilds and deploys in about 2 minutes
```

**Option B — edit the JSON files directly**, then commit and push as above.

Rules that matter:
- Titles use **English letters**; the page address (slug) is the JSON file name.
- Image file names are **lowercase** (Cloudflare serves files case-sensitively).
- Images: about 1100 px wide and under 1 MB.
- `year` is a number; award `type` is one of `win`, `finalist`, `nomination`, `screening`, `round`, `participation`.
- Only awards with `type: "win"` are counted as "awards won".

### The public `/admin` page is closed on purpose

`public/_redirects` sends `/admin` and `/admin/*` to the home page. The owner chose not to use GitHub, so no public login is needed.
To open it later for another editor: delete those two lines, deploy the OAuth login Worker (`sveltia-cms-auth`),
create a GitHub OAuth App, set `base_url` in `public/admin/config.yml`, and test the login end to end.
See `docs/TECHNICAL_DECISIONS.md`, decision 4.

## Deployment

Pushing to `main` triggers a build on Cloudflare.

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Build variable | `NODE_VERSION=22` |
| Assets directory | `./dist` (in `wrangler.jsonc`) |

The Worker name in `wrangler.jsonc` must match the project name in Cloudflare (`blackclap-website`).

**Roll back a bad change:** in GitHub open the bad commit, choose *Revert*, merge to `main`; Cloudflare rebuilds the previous state.

## Configuration and secrets

| Item | Where it lives | Secret? |
|---|---|---|
| Web3Forms access key | `src/data/site.js` (`web3formsKey`) | No — public by design, it is sent from the browser |
| Cloudflare, GitHub, domain registrar accounts | Owner's / maintainer's password manager | **Yes** |

No `.env` files are used. `.env`, `node_modules/` and `dist/` are git-ignored.

## Known pitfalls

- **`package-lock.json`:** a lock file regenerated on Windows once broke the Linux build on Cloudflare
  (`npm ci` failed on missing optional packages). After any `npm install` / `npm update`, run `git status`
  and only commit the lock file if you changed dependencies on purpose. Always run `npm run build` first.
- **`decap-cms.js` is a self-hosted copy and does not update itself.** Refresh it every few months:
  ```powershell
  $v = npm view decap-cms version
  Invoke-WebRequest "https://unpkg.com/decap-cms@$v/dist/decap-cms.js" -OutFile public/admin/decap-cms.js
  ```
- The newsletter box only emails the address to the site owner. It is **not** a mailing list.

## Monthly maintenance

1. `npm audit` and `npm outdated`; review Dependabot pull requests (patch updates: test the build first).
2. Confirm the domain renewal date and that a valid payment card is on file in the owner's Cloudflare account.
3. Send a test message through the contact form.
4. Check the Cloudflare deployment history for failed builds.
