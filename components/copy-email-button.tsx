"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { getContactEmail } from "@/lib/contact-email";

export function CopyEmailButton() {
  const [status, setStatus] = useState("");
  const [manualEmail, setManualEmail] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyEmail() {
    const email = getContactEmail();
    clearTimeout(timer.current);
    let copied = false;
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      const textarea = document.createElement("textarea");
      const focused = document.activeElement;
      textarea.value = email;
      textarea.setAttribute("aria-label", "Email address to copy");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      try {
        textarea.select();
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      } finally {
        textarea.remove();
        if (focused instanceof HTMLElement) focused.focus();
      }
    }
    setManualEmail(copied ? "" : email);
    setStatus(copied ? "Copied" : "Select and copy the email address below.");
    if (copied) timer.current = setTimeout(() => setStatus(""), 2000);
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <Button type="button" variant="outline" className="min-h-6 min-w-6" onClick={copyEmail}>
        {status === "Copied" ? "Copied" : "Copy email"}
      </Button>
      <span role="status" aria-live="polite" aria-atomic="true" className="text-sm text-muted-foreground">{status}</span>
      {manualEmail && <input readOnly value={manualEmail} aria-label="Email address to copy" className="min-h-6" ref={(input) => { if (input) { input.focus(); input.select(); } }} />}
    </span>
  );
}
