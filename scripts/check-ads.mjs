#!/usr/bin/env node
// Postbuild gate: pages hidden from Google never load the ad script. Runs the loader's own rule on the built pages.
import { readFileSync } from "node:fs";
import { adsAllowed } from "../lib/ads-allowed.mjs";

const HIDDEN = ["contact", "privacy-policy", "terms-of-service", "_not-found"];
const OPEN = ["index", "blog", "tools/random-word-generator"];

const read = (page) => readFileSync(`.next/server/app/${page}.html`, "utf8");
const robotsTags = (html) => [...html.matchAll(/<meta name="robots" content="([^"]*)"/g)].map(([, content]) => content);

const errors = [];
for (const page of HIDDEN) {
  const html = read(page);
  if (adsAllowed(robotsTags(html))) errors.push(`${page}: hidden page would load ads`);
  if (/<(?:script|link)\b[^>]*adsbygoogle\.js/.test(html)) errors.push(`${page}: ad script is in the page HTML`);
}
for (const page of OPEN) {
  if (!adsAllowed(robotsTags(read(page)))) errors.push(`${page}: normal page would lose its ads`);
}

if (errors.length) {
  console.error(`check-ads:\n${errors.join("\n")}`);
  process.exit(1);
}
console.log(`check-ads ok: ${HIDDEN.length} hidden, ${OPEN.length} open`);
