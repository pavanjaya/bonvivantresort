"use client";

export default function FooterNewsletter() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex w-full max-w-md items-stretch overflow-hidden rounded-full border border-cta-foreground/30"
    >
      <input
        type="email"
        required
        aria-label="Email address for newsletter subscription"
        placeholder="Email address"
        className="w-full min-w-0 bg-transparent pl-6 pr-4 py-3 text-sm text-cta-foreground placeholder:text-cta-foreground/50 focus:outline-none"
      />
      <button
        type="submit"
        className="m-1 shrink-0 rounded-full bg-cta-foreground px-6 py-3 text-xs uppercase tracking-[0.15em] text-footer transition-colors hover:bg-gold hover:text-cta-foreground"
      >
        Sign up
      </button>
    </form>
  );
}
