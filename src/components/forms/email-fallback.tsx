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
    <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
      <a
        href={mailto}
        className="break-all text-body font-medium text-accent underline underline-offset-4"
      >
        {SITE.email}
      </a>
      {/* Icon only; the label lives in aria-label and the tooltip. The touch
          target stays 40px even though the glyph is 16px. */}
      <button
        type="button"
        onClick={onCopy}
        aria-label={copy === "copied" ? copiedLabel : copyLabel}
        title={copy === "copied" ? copiedLabel : copyLabel}
        className="-m-2 inline-flex size-10 cursor-pointer items-center justify-center rounded-control text-fg-muted transition-colors duration-150 hover:text-accent"
      >
        {copy === "copied" ? (
          <Check aria-hidden className="size-4 text-accent" />
        ) : (
          <Copy aria-hidden className="size-4" />
        )}
      </button>
      {copy === "failed" && (
        <p className="w-full text-small text-fg-muted">{copyFailedLabel}</p>
      )}
    </div>
  );
}
