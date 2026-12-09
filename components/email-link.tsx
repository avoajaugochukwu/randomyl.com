"use client";

import { useEffect, useState } from "react";
import { getContactEmail } from "@/lib/contact-email";
import { CONTACT_EMAIL_USER, CONTACT_EMAIL_DOMAIN } from "@/lib/site";

export function EmailLink() {
  const [email, setEmail] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Keep server and first client render obfuscated until mount.
    setEmail(getContactEmail());
  }, []);

  if (!email) return <span>{`${CONTACT_EMAIL_USER} [at] ${CONTACT_EMAIL_DOMAIN.replaceAll(".", " [dot] ")}`}</span>;

  return <a href={`mailto:${email}`} aria-label={`Email ${email}`} className="inline-block min-h-6 underline underline-offset-4">{email}</a>;
}
