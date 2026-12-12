import { siFacebook, siInstagram, siPinterest, siYoutube } from "simple-icons";

// Official brand marks from Simple Icons.
const ICONS = {
  instagram: siInstagram,
  facebook: siFacebook,
  youtube: siYoutube,
  pinterest: siPinterest,
};

export type SocialPlatform = keyof typeof ICONS;

export default function SocialIcon({
  platform,
  size = 16,
  className = "",
}: {
  platform: SocialPlatform;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d={ICONS[platform].path} />
    </svg>
  );
}
