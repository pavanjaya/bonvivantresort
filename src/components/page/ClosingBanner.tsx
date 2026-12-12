import Image from "next/image";
import Reveal from "../Reveal";

type Action = { label: string; href: string };

const PILL =
  "rounded-full px-8 py-3.5 text-button uppercase transition-colors";

// Full-width photo that closes a page with one clear next step.
export default function ClosingBanner({
  image,
  alt,
  title,
  text,
  primary,
  secondary,
  children,
}: {
  image: string;
  alt: string;
  title: string;
  text: string;
  primary: Action;
  secondary?: Action;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative flex min-h-[30rem] items-center justify-center overflow-hidden px-6 py-24 text-center text-white">
      <Image
        src={image}
        alt={alt}
        fill
        sizes="100vw"
        className="object-cover object-[50%_65%]"
      />
      <div className="absolute inset-0 bg-black/45" />
      <Reveal className="relative flex flex-col items-center">
        <h2 className="max-w-xl font-serif text-[1.75rem] font-light leading-snug sm:text-[2rem]">
          {title}
        </h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">{text}</p>
        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href={primary.href}
            className={`${PILL} bg-white text-foreground hover:bg-cta hover:text-cta-foreground`}
          >
            {primary.label}
          </a>
          {secondary ? (
            <a
              href={secondary.href}
              className={`${PILL} border border-white/60 hover:bg-white hover:text-foreground`}
            >
              {secondary.label}
            </a>
          ) : null}
        </div>
        {children}
      </Reveal>
    </section>
  );
}
