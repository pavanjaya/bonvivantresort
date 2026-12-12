import Emblem from "../Emblem";
import Reveal from "../Reveal";

// A centred, quiet introduction between large images.
export default function Statement({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl px-6 py-24 text-center lg:py-32">
      <Emblem className="mx-auto h-6 w-auto text-gold" />
      <h2 className="mt-6 font-serif text-[1.75rem] font-light leading-snug text-foreground sm:text-[2rem]">
        {title}
      </h2>
      <p className="mt-5 text-sm leading-loose text-foreground/70">{children}</p>
    </Reveal>
  );
}
