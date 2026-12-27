# Security notes
Randomyl (randomyl.com) is a set of random generators. Every one runs in the browser. There are no API routes and no AI calls.
The GitHub repo is public.

## What we protect
- The site itself: what visitors see, and the domain's DNS and email.
- What visitors type into a tool, such as WiFi passwords for a QR code. It stays in the browser.
- Network (IP) addresses left in the old AI counter, deleted just after their day ends.

## Who can do what
- Public visitor: read the site and use the generators. There is no login and nothing to send to a server.
- Owner: Cloudflare and GitHub accounts. There is no admin page. A push to `main` deploys through Cloudflare Workers Builds.

## Rules that must hold
- No tool sends what a visitor types. QR codes are drawn in the browser from the form fields or from `lib/qrSamples.ts`. (`QRGenerator`, `app/tools/random-qr-code-generator/QRGenerator.tsx`; `qrContent`, `lib/qrContent.ts`)
- The old AI counter is no longer called. Its timer deletes the last day's network addresses. (`alarm`, `lib/aiCounter.ts`)
- In the EEA, UK and Switzerland, Google tags start with consent denied. Google's own message, from the AdSense script, asks. We show no banner. With Global Privacy Control, ad personalisation and Google Analytics are off. (`ConsentDefaults`, `components/common/ConsentDefaults.tsx`)
- The ad script does not load on a page whose robots tag says noindex, or on a 404. A script already loaded on an earlier page stays when the visitor clicks through to one. (`adsAllowed`, `lib/ads-allowed.mjs`; `AdsenseLoader`, `components/common/AdsenseLoader.tsx`; checked by `scripts/check-ads.mjs`)
- Requests to another host, such as `www` or `workers.dev`, get a 301 to the main domain, when they reach the Worker. (`fetch`, `worker.js`)
- Pages served through the Worker get the security headers. Redirects and static files do not. (`SECURITY_HEADERS` and `fetch`, `worker.js`)
- `<` is escaped in data passed to `JsonLd`. (`JsonLd`, `lib/jsonld.tsx`)
- `npm run deploy` stops outside Workers Builds. A direct `wrangler` or `opennextjs-cloudflare` command is not stopped. (`scripts/ci-only.mjs`)
- `.env` files and Google credential files stay out of git. `.env.production` is the exception and holds only the public AdSense id. (`.gitignore`, `site-infra/.gitignore`)

## Not a worry
- FAQ structured data is not escaped. The text is our own. (`FAQList`, `components/common/faq/FAQList.tsx`)
- The AdSense id is public.

## Secrets
- Worker: `OPENAI_API_KEY` is still stored in Cloudflare but no code reads it. The owner can delete it.
- `site-infra/` scripts, run on the owner's machine: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `RAILWAY_API_TOKEN`, `HOSTINGER_API_TOKEN`, and the Google credential files.
- The local `.env` holds other tool keys. It is not in git.

## Before a push
Code is blocked from pushing until a separate reviewer passes it. Steps: skill `verify`, section Review before push.
Sensitive paths: `lib/aiCounter.ts`, `lib/qrContent.ts`, `lib/qrSamples.ts`, `app/tools/random-qr-code-generator`, `app/layout.tsx`, `components/common/ConsentDefaults.tsx`, `components/common/AdsenseLoader.tsx`, `lib/ads-allowed.mjs`, `scripts/check-ads.mjs`, `worker.js`, `wrangler.jsonc`, `site-infra`
