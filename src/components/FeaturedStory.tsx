export default function FeaturedStory() {
  return (
    <section className="mx-auto max-w-[1600px] px-6 pt-14 pb-4 sm:px-10">
      <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
        Bon Vivant Journal
      </p>
      <h2 className="mt-3 max-w-2xl font-serif text-3xl font-light leading-tight text-foreground sm:text-4xl">
        A Conversation on Slow Travel with Chef Elena Marchetti
      </h2>
      <a
        href="#journal"
        className="mt-4 inline-block w-fit rounded-full border border-foreground/40 px-8 py-3 text-xs uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-foreground hover:text-background"
      >
        Discover more
      </a>
    </section>
  );
}
