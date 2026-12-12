"use client";

import { useState } from "react";
import { mailto } from "@/lib/contact";

// There is no mailing service yet: signing up sends an email to the resort.
export default function FooterNewsletter() {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const email = new FormData(e.currentTarget).get("email");
          window.location.href = mailto(
            "Newsletter signup",
            `Please add ${email} to your newsletter.`,
          );
          setSent(true);
        }}
        className="flex items-center gap-4 border-b border-cta-foreground/30 pb-3 focus-within:border-gold"
      >
        <input
          name="email"
          type="email"
          required
          aria-label="Email address for newsletter subscription"
          placeholder="Email address"
          className="w-full min-w-0 bg-transparent text-sm text-cta-foreground placeholder:text-cta-foreground/45 focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 text-button uppercase text-gold transition-colors hover:text-cta-foreground"
        >
          Subscribe
        </button>
      </form>
      <p className="mt-2 min-h-4 text-xs text-cta-foreground/60" aria-live="polite">
        {sent ? "Press send in your email app to join." : ""}
      </p>
    </div>
  );
}
