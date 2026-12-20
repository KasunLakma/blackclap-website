# Handover Checklist

Tick items when done. "Owner" means the business owner (the director).

## 1. Accounts and ownership

| Service | Owner after handover | 2FA on | Notes |
|---|---|---|---|
| Owner's email (Gmail) | Owner | [x] done | Resets every other account; protect it first |
| Cloudflare (hosting, DNS, domain) | **Owner** | [ ] | Developer is a member with the *Administrator* and *Billing* roles only. Remove the Billing role after the domain is bought |
| Domain `blackclapproductions.com` | **Owner** (registered in the owner's Cloudflare account) | [ ] | Registrant details are the owner's, written in English letters; verify the registrant email immediately after purchase |
| GitHub repository `blackclap-website` | Developer (private) | [ ] | Owner has no GitHub account by choice. Give the owner a source backup (ZIP) and these docs. The repository can be transferred on request (Settings → Transfer) |
| Web3Forms access key | Owner's email | n/a | Messages arrive in the owner's inbox |

Never send passwords or recovery codes by WhatsApp or plain email. Print the 2FA recovery codes and keep them safely.

### Domain payment (agreed arrangement)

- [ ] The developer pays the first-year fee with the developer's card in the owner's Cloudflare account; the owner reimburses the actual amount (see the Cloudflare invoice)
- [ ] The owner confirms the domain name in writing before purchase (registrations are not refundable)
- [ ] After purchase the developer **removes their own card**; the owner adds **their own card** as the default payment method
- [ ] Renewal date: ____________ (Cloudflare charges the default card up to 30 days before expiry; set a reminder)

## 2. Review feedback log (external engineer review, December 2026)

| Item | Status |
|---|---|
| Web3Forms access key is a placeholder; contact form and newsletter are inactive | [ ] Open — needs the owner's key |
| `/admin` is redirected to the home page | By design — the owner declined GitHub (see TECHNICAL_DECISIONS, decision 4) |
| `npm run build` failed with "'astro' is not recognized" | Cause: dependencies not installed. Run `npm ci` first. [ ] Clean-clone build test to be run |
| Featured award text hard-coded on the Films page / wrong festival on the Theatre banner | [x] Fixed — text is generated from the data (`src/data/awards.js`) |
| Missing posters (6 of 10 films, 2 of 4 productions), galleries, synopses, videos, founder/team photos, vision, mission | [ ] Content pending from the owner |
| Confirm contact details are final | [ ] Pending owner confirmation |
| Clean repository and README | [x] `data-backup/` removed, README rewritten |

## 3. Pending work

- [ ] Owner approves the name and price of the domain in writing
- [ ] Register the domain (owner's Cloudflare account); owner clicks the verification email
- [ ] Create the production project in the owner's Cloudflare account (same build settings) and connect the custom domain (apex and `www`)
- [ ] Get the Web3Forms key with the owner's email, set it in `src/data/site.js`, test the contact form and the newsletter box
- [ ] Favicon (owner's logo), custom 404 page, sitemap, robots.txt, social share image and Open Graph tags
- [ ] Owner confirms names and spellings (for example "Nishsanka" / "Nishshanka"), awards and photo rights in writing
- [ ] Owner supplies synopses, trailer links, posters, founder/team photos, vision and mission
- [ ] Privacy notice for the contact form
- [ ] Optional: further independent review

## 4. Pre-launch checks

- [ ] Fresh clone: `npm ci` and `npm run build` succeed (expect 29 pages)
- [ ] `npm audit` → 0 vulnerabilities
- [ ] `git status` clean and equal to `origin/main`
- [ ] Phone check in Samsung Internet and Chrome (home, films, theatre, gallery, contact)
- [ ] Lighthouse run (Performance, Accessibility, SEO, Best Practices)
- [ ] securityheaders.com, Mozilla Observatory and SSL Labs on the final domain
- [ ] Contact form and newsletter test messages received by the owner
- [ ] Domain auto-renew on, registrar lock on, owner's card on file

## 5. Launch

- [ ] Point the domain to the Cloudflare project; verify HTTPS
- [ ] Update festival / social links to the new domain
- [ ] Only then disable the temporary `workers.dev` address (the old link stops working)

## 6. Handover to the owner

- [ ] Give the owner a source backup (ZIP of the repository) and the docs, kept in a safe place
- [ ] Explain how content updates work (the owner sends text and images; the maintainer publishes)
- [ ] Agree the update process in writing: how updates are sent, turnaround time, what is included per month, extra updates, new pages quoted separately
- [ ] Agree a support window for bug fixes (for example 14–30 days) and any maintenance plan
- [ ] Final sign-off from the owner

## 7. Sign-off

| | Name | Date | Signature |
|---|---|---|---|
| Developer | | | |
| Owner | | | |
