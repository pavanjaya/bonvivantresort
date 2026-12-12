"use client";

import { useState } from "react";
import { mailto } from "@/lib/contact";

const TOPICS = ["A stay", "Wedding or event", "Dining", "Spa", "Something else"];

const FIELD =
  "w-full border-b border-foreground/25 bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-foreground/35 focus:border-cta";
const LABEL = "text-label uppercase text-muted";

// There is no backend yet: sending opens the visitor's email app with the
// message filled in.
export default function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email")}`,
      "",
      String(data.get("message")),
    ];
    window.location.href = mailto(`Enquiry: ${topic}`, lines.join("\n"));
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <fieldset>
        <legend className={LABEL}>I am writing about</legend>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {TOPICS.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={topic === option}
              onClick={() => setTopic(option)}
              className={`whitespace-nowrap rounded-full border px-3.5 py-2 text-xs transition-colors lg:px-2.5 xl:px-3.5 ${
                topic === option
                  ? "border-cta bg-cta text-cta-foreground"
                  : "border-foreground/25 text-foreground hover:border-foreground"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2">
        <label>
          <span className={LABEL}>Name</span>
          <input name="name" required autoComplete="name" className={FIELD} />
        </label>
        <label>
          <span className={LABEL}>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" className={FIELD} />
        </label>
      </div>
      <label>
        <span className={LABEL}>Email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className={FIELD}
        />
      </label>
      <label>
        <span className={LABEL}>Message</span>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Dates, number of guests and anything else"
          className={`${FIELD} resize-none`}
        />
      </label>

      <div>
        <button
          type="submit"
          className="rounded-full bg-cta px-10 py-4 text-button uppercase text-cta-foreground transition-colors hover:bg-accent"
        >
          Send enquiry
        </button>
        <p className="mt-4 text-xs text-muted" aria-live="polite">
          {sent
            ? "Your email app should now be open. Press send there to reach us."
            : "This opens your email app with your message filled in."}
        </p>
      </div>
    </form>
  );
}
