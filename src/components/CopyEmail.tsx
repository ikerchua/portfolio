"use client";

import { useState } from "react";

export function CopyEmail({ email, label, done }: { email: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard access can be refused; offer the address so it can still be copied by hand.
      window.prompt(label, email);
    }
  };
  return (
    <button type="button" className="button" onClick={copy} data-testid="copy-email">
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
