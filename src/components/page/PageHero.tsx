import Image from "next/image";

// Full-width photo that opens a page, used with <Header overlay />.
export default function PageHero({
  image,
  alt,
  title,
  line,
}: {
  image: string;
  alt: string;
  title: string;
  line: string;
}) {
  return (
    <section className="relative h-[80svh] min-h-[480px] w-full overflow-hidden">
      <Image
        src={image}
        alt={alt}
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/40" />
      <div className="absolute inset-x-0 bottom-0 px-6 pb-12 text-white sm:px-10 sm:pb-16">
        <h1 className="font-serif text-4xl font-light leading-[1.08] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-md text-sm text-white/85 sm:text-base">{line}</p>
      </div>
    </section>
  );
}
