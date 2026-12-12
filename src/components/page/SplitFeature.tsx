import Image from "next/image";
import Reveal from "../Reveal";

// Half photo, half text, edge to edge. `reverse` puts the photo on the right.
export default function SplitFeature({
  id,
  image,
  alt,
  eyebrow,
  title,
  text,
  facts = [],
  link,
  reverse = false,
}: {
  id?: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  text: string;
  facts?: [string, string][];
  link?: { label: string; href: string };
  reverse?: boolean;
}) {
  return (
    <section id={id} className="grid scroll-mt-20 bg-[#ece5d3] lg:grid-cols-2">
      <div
        className={`relative min-h-[320px] lg:min-h-[640px] ${reverse ? "lg:order-2" : ""}`}
      >
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <Reveal className="flex flex-col justify-center px-6 py-16 sm:px-14 lg:px-20">
        <p className="text-label uppercase text-muted">{eyebrow}</p>
        <h2 className="mt-3 font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]">
          {title}
        </h2>
        <p className="mt-5 max-w-md text-sm leading-loose text-foreground/70">
          {text}
        </p>
        {facts.length ? (
          <dl className="mt-9 max-w-md border-b border-foreground/10">
            {facts.map(([term, value]) => (
              <div
                key={term}
                className="flex justify-between gap-6 border-t border-foreground/10 py-3.5 text-sm"
              >
                <dt className="text-foreground">{term}</dt>
                <dd className="text-right text-foreground/60">{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {link ? (
          <a
            href={link.href}
            className="mt-9 w-fit rounded-full border border-foreground/40 px-8 py-3 text-button uppercase text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            {link.label}
          </a>
        ) : null}
      </Reveal>
    </section>
  );
}
