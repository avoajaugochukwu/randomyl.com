# Security notes
Randomyl (randomyl.com) is a set of random generators. Four use AI: phone number, noun, Bible verse and QR code.
The GitHub repo is public.

## What we protect
- Money: each AI call costs us money.
- Our keys, above all `OPENAI_API_KEY`.
- The site itself: what visitors see, and the domain's DNS and email.
- Prompts typed into the AI tools. They go to OpenAI.
- Network (IP) addresses in the AI counter, deleted just after their day ends.
- QR form details, such as WiFi passwords. They stay in the browser.

## Who can do what
- Public visitor: read the site and use the generators, including the four routes in `app/api`, up to the daily limits. There is no login.
- Owner: Cloudflare, OpenAI and GitHub accounts. There is no admin page. A push to `main` deploys through Cloudflare Workers Builds.

## Rules that must hold
- The OpenAI key is read only on the server. (`getOpenAI`, `lib/openai.ts`)
- The server picks the AI model. The browser cannot. (`CHAT_MODEL`, `lib/openai.ts`; `POST` in each `app/api/*/route.ts`)
- A failed AI route returns a fixed message, not the error or a stack trace. (`POST` in each `app/api/*/route.ts`)
- Each AI route checks the type and size of every input it uses before it calls OpenAI. A prompt is at most 500 characters. (`admit`, `lib/aiGuard.ts`; `PROMPT_MAX`, `lib/aiLimits.ts`; `POST` in each route)
- Every AI reply has a token cap. (`max_tokens`, `POST` in each route)
- QR codes are drawn in the browser. The form fields are not sent; only the content type and prompt of the AI choice are. (`QRGenerator`, `app/tools/random-qr-code-generator/QRGenerator.tsx`; `qrContent`, `lib/qrContent.ts`)
- The noun, Bible and phone routes return the model's list only when it has the expected shape. (`replyList`, `lib/aiGuard.ts`)
- An AI request is one OpenAI call: no retries, 30 seconds at most. (`getOpenAI`, `lib/openai.ts`)
- A request is counted before the AI call: 50 a day per network (IPv4 address or IPv6 /64), 1000 a day for the whole site, UTC days. (`overLimit`, `lib/aiGuard.ts`; `AiCounter`, `lib/aiCounter.ts`)
- If the counter fails, OpenAI is not called. (`overLimit`, `lib/aiGuard.ts`) `next dev` skips the counter.
- Old days are deleted by a timer. (`alarm`, `lib/aiCounter.ts`)
- In the EEA, UK and Switzerland, Google tags start with consent denied. Google's own message, from the AdSense script, asks. We show no banner. With Global Privacy Control, ad personalisation and Google Analytics are off. (`ConsentDefaults`, `components/common/ConsentDefaults.tsx`)
- The ad script does not load on a page whose robots tag says noindex, or on a 404. A script already loaded on an earlier page stays when the visitor clicks through to one. (`adsAllowed`, `lib/ads-allowed.mjs`; `AdsenseLoader`, `components/common/AdsenseLoader.tsx`; checked by `scripts/check-ads.mjs`)
- Requests to another host, such as `www` or `workers.dev`, get a 301 to the main domain, when they reach the Worker. (`fetch`, `worker.js`)
- Pages served through the Worker get the security headers. Redirects and static files do not. (`SECURITY_HEADERS` and `fetch`, `worker.js`)
- `<` is escaped in data passed to `JsonLd`. (`JsonLd`, `lib/jsonld.tsx`)
- `npm run deploy` stops outside Workers Builds. A direct `wrangler` or `opennextjs-cloudflare` command is not stopped. (`scripts/ci-only.mjs`)
- `.env` files and Google credential files stay out of git. `.env.production` is the exception and holds only the public AdSense id. (`.gitignore`, `site-infra/.gitignore`)

## Not a worry
- Someone using many networks can use up the day's site limit. The cost stays capped.
- A visitor who tricks the AI into an odd reply. It goes back only to them.
- FAQ structured data is not escaped. The text is our own. (`FAQList`, `components/common/faq/FAQList.tsx`)
- The AdSense id is public.

## Secrets
- Worker: `OPENAI_API_KEY`.
- `site-infra/` scripts, run on the owner's machine: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `RAILWAY_API_TOKEN`, `HOSTINGER_API_TOKEN`, and the Google credential files.
- The local `.env` holds other tool keys. It is not in git.

## Before a push
Code is blocked from pushing until a separate reviewer passes it. Steps: skill `verify`, section Review before push.
Sensitive paths: `app/api`, `lib/openai.ts`, `lib/aiGuard.ts`, `lib/aiCounter.ts`, `lib/aiLimits.ts`, `lib/qrContent.ts`, `app/tools/random-qr-code-generator`, `app/hooks/useGenerator.ts`, `app/layout.tsx`, `components/common/ConsentDefaults.tsx`, `components/common/AdsenseLoader.tsx`, `lib/ads-allowed.mjs`, `scripts/check-ads.mjs`, `worker.js`, `wrangler.jsonc`, `site-infra`
