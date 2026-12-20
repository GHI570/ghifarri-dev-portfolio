"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({
  email,
  variant = "dark",
}: {
  email: string;
  variant?: "dark" | "light";
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const classes =
    variant === "dark"
      ? "border-border-on-dark bg-ink text-ink-on-dark hover:bg-white/10"
      : "border-border bg-surface text-ink hover:bg-surface-muted";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${classes}`}
      aria-label={`Copy ${email}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden="true" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}
