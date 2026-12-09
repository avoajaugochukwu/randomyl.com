"use client";

import { CONTACT_EMAIL_USER, CONTACT_EMAIL_DOMAIN } from "@/lib/site";

export function getContactEmail() {
  if (typeof window === "undefined") throw new Error("Contact email is client-only");
  return [CONTACT_EMAIL_USER, CONTACT_EMAIL_DOMAIN].join("@");
}
