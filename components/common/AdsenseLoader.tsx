"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { adsAllowed } from "@/lib/ads-allowed.mjs";

const pageAllowsAds = () =>
  adsAllowed(Array.from(document.querySelectorAll<HTMLMetaElement>('meta[name="robots"]'), (tag) => tag.content));

// The layout stays mounted between pages, so watch for the next page's robots tag.
function onHeadChange(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.head, { childList: true, subtree: true, attributes: true, attributeFilter: ["content"] });
  return () => observer.disconnect();
}

export default function AdsenseLoader() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  // False on the server: next/script would put a preload of the ad script in every page's HTML.
  const allowed = useSyncExternalStore(onHeadChange, pageAllowsAds, () => false);
  if (!client || !allowed) return null;

  return (
    <Script
      id="adsbygoogle-loader"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      strategy="afterInteractive"
      crossOrigin="anonymous"
    />
  );
}
