"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { SITE } from "@/content/site";

/**
 * The address, offered rather than forced. Shown when the form could not send.
 *
 * The page never opens the mail app by itself: assigning a `mailto:` to
 * `window.location` reloaded the page in some browsers and did nothing in
 * others. The link still carries the visitor's message pre-filled, so a click
 * opens it ready to send, and the copy button covers a browser with no mail
 * app registered.
 */
export function EmailFallback({
  mailto,
  copyLabel,
  copiedLabel,
  copyFailedLabel,
}: {
  /** `mailto:` URL with the subject and body pre-filled. */
  mailto: string;
  copyLabel: string;
  copiedLabel: string;
  copyFailedLabel: string;
}) {
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <a
        href={mailto}
        className="break-all text-body font-medium text-accent underline underline-offset-4"
      >
        {SITE.email}
      </a>
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-control border border-border-strong px-4 text-small text-fg transition-colors duration-150 hover:border-accent"
      >
        {copy === "copied" ? (
          <Check aria-hidden className="size-4" />
        ) : (
          <Copy aria-hidden className="size-4" />
        )}
        {copy === "copied" ? copiedLabel : copyLabel}
      </button>
      {copy === "failed" && (
        <p className="w-full text-small text-fg-muted">{copyFailedLabel}</p>
      )}
    </div>
  );
}
