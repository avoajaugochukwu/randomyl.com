import { Metadata } from "next";

export const baseUrl = 'https://randomyl.com';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    template: '%s | Randomyl',
    default: 'Randomyl',
  },
};
