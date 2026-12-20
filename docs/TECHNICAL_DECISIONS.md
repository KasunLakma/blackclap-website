# Technical Decisions and Security Notes

*Project:* BLACKCLAP Film & Theatre Productions website
*Last updated:* December 2026
*Prepared by:* [Developer name]

This document records why the site is built the way it is, what has actually been verified,
and what is still open. It is written so a second engineer can review it quickly.

## 1. Context

A portfolio site for a film and theatre production company: about 29 pages (home, films, theatre,
awards, gallery, news, about, team, contact). The owner is not technical and has chosen **not** to use GitHub.
A maintainer (the developer) updates content when the owner sends it. Running costs should be close to zero.

## 2. Architecture

```
Visitor ──► Cloudflare (static files + security headers) ◄── build ── GitHub repo (main) ◄── maintainer's computer
                                                                                              (JSON edits, optional local Decap form editor)
Contact form ──► Web3Forms API ──► site owner's email
```

There is **no database and no server-side application code**. The site is pre-built HTML, CSS, JS and images.
Nothing on the public site can change content; content changes only through commits to the repository.

## 3. Decisions

| # | Decision | Why | Trade-off / alternatives |
|---|---|---|---|
| 1 | **Static site with Astro** | Small attack surface (no database, no login on the public site, no server code), fast, cheap | Dynamic features need third-party services |
| 2 | **Cloudflare Workers static assets**, auto-deploy from `main` | Simple, global CDN, HTTPS, Git-based deploys. Cloudflare's documentation states that requests to static assets are free and unlimited, and Workers Builds on the free plan includes 3,000 build minutes per month | Plan limits can change; re-check before launch |
| 3 | **Content as JSON files in Git** | Every change is versioned, so Git history is the audit trail and the backup; easy rollback | A change needs a rebuild (about 1–3 minutes) |
| 4 | **Content is edited by the maintainer; the CMS is used locally only; public `/admin` is closed** | The owner declined to create a GitHub account (Decap's GitHub backend needs one, with write access to the repository). A custom admin was rejected: new login/database code is where hand-written sites get breached and it costs weeks. Closing `/admin` removes a public login surface, a third-party OAuth Worker, and a GitHub OAuth token with broad (`repo`) scope | Owner depends on the maintainer for every update. Mitigations: source backup and docs handed to the owner; repository transferable on request; a support/maintenance agreement. **Alternatives if the owner later wants self-service:** (a) enable the Decap GitHub flow (steps in README), or (b) move to a hosted CMS with its own login, such as Sanity or Tina Cloud |
| 5 | **`decap-cms.js` self-hosted** (not loaded from a CDN) | Keeps a third-party script out of any page that could handle a GitHub token | Must be refreshed manually every few months |
| 6 | **Web3Forms for the contact form** | No backend needed; free tier (250 submissions/month at the time of checking) | Access key is public by design; spam protection is a honeypot only; the "newsletter" box only emails the address to the owner (not a mailing list) |
| 7 | **Security headers via `_headers`**; CSP deferred | Quick, low-risk hardening | A strict Content-Security-Policy is not set yet because of Google Fonts, YouTube/Vimeo embeds and Web3Forms. Plan: test in report-only mode first |
| 8 | **Domain registered through Cloudflare Registrar in the owner's name** (`blackclapproductions.com`) | At-cost pricing with no markup, free WHOIS redaction, one account for domain + DNS + hosting | Cloudflare Registrar requires Cloudflare nameservers, and a newly registered domain cannot be transferred out for 60 days. One account to protect, so 2FA and recovery codes are essential |

## 4. Security model

**Assets worth protecting:** the GitHub repository (source and content), the Cloudflare account (hosting and domain),
and the owner's email (it can reset all of the above).

| Threat | Likelihood | Mitigation | If it happens |
|---|---|---|---|
| Account takeover (GitHub, Cloudflare, email) | Medium | 2FA everywhere, unique passwords, password manager | Revert via Git history, rotate passwords and tokens |
| Domain lapses (card expires or auto-renew fails) | Medium | Auto-renew on, owner's own card on file, renewal date in the handover document | Renew immediately; recover through Cloudflare |
| Bad or mistaken content edit | Medium | Git history, `Revert` | Revert the commit |
| Form spam | High | Honeypot field; Web3Forms limits | Add captcha if needed |
| Compromised third-party script | Low | Few third parties (Google Fonts, YouTube/Vimeo, Web3Forms); CMS script self-hosted and not publicly reachable | Replace script, redeploy |
| Vulnerable npm dependency | Low | Dependabot, `npm audit`, lock file | Update and redeploy |
| Single maintainer unavailable | Medium | Docs, source backup for the owner, repository transfer option | Hand the repository and docs to another developer |
| Database attacks, server takeover through app code | Not applicable | No database, no server-side code | — |

**Built-in protections:** video embeds accept only YouTube / Vimeo IDs; content is stored as plain text (no raw HTML from data);
external links use `rel="noopener"`; no secrets in the repository; the repository is private.

## 5. What has been verified

- `npm audit` → 0 vulnerabilities (December 2026).
- Local build from the committed lock file → 29 pages built; Cloudflare deployments succeeded.
- Static review of the repository (December 2026): all JSON data valid; every image path resolves (case-sensitive);
  all internal links resolve; CMS config fields match the data fields; lock file is in sync with `package.json`,
  includes the Linux native packages, and every entry has an integrity hash and a `registry.npmjs.org` source.
- Source scan for secret-like words and token patterns → no findings; `.env`, `node_modules/`, `dist/` are git-ignored.
- Security headers present on the live site: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`,
  `Permissions-Policy`, `Strict-Transport-Security`.

## 6. What has NOT been verified yet

- A clean-clone build on a fresh checkout (`git clone` → `npm ci` → `npm run build`) after the latest changes.
- Contact form delivery (the Web3Forms key is not set yet).
- The custom domain, HTTPS redirect and an external header / TLS scan (securityheaders.com, Mozilla Observatory, SSL Labs).
- Lighthouse scores and testing on real phones and several browsers.
- Privacy and legal review (contact-form data, photo rights, Sri Lankan data protection rules).
- **No independent security audit or penetration test has been done.** The low-risk profile comes from the static design, not from a professional assessment.

## 7. Known limitations and next improvements

1. Add a Content-Security-Policy (start with `Content-Security-Policy-Report-Only`).
2. Add a custom 404 page, sitemap, robots.txt, favicon and social share (Open Graph) tags once the final domain is connected.
3. Consider `youtube-nocookie.com` for embeds and self-hosting the fonts (fewer third-party requests).
4. Home page tiles are code-only (`src/data/home.js`).
5. No automated tests or link checker; add a CI check for broken links and `npm audit`.
6. Many items still need content from the owner: synopses, trailer links, posters, galleries, founder/team photos, vision and mission.
