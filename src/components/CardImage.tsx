import Image from "next/image";
import PlaceholderImage, { PlaceholderTone } from "./PlaceholderImage";

// Shows a photo when one is set, otherwise the colour placeholder.
export default function CardImage({
  src,
  alt,
  tone = "sand",
  className = "",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
}: {
  src?: string;
  alt: string;
  tone?: PlaceholderTone;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (!src) return <PlaceholderImage tone={tone} className={className} />;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
