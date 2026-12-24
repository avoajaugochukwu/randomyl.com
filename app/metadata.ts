import { Metadata } from "next";

export const baseUrl = 'https://randomyl.com';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    template: '%s | Randomyl',
    default: 'Randomyl',
  },
  // The ad loader waits for a robots tag, so every page needs one (lib/ads-allowed.mjs).
  robots: { index: true, follow: true },
};
