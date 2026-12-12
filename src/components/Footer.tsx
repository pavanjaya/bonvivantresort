import Emblem from "./Emblem";
import FooterNewsletter from "./FooterNewsletter";
import Logo from "./Logo";
import StarBorder from "./StarBorder";
import { ADDRESS } from "@/lib/contact";
import { RESERVATIONS } from "@/lib/stay";
import SocialIcon, { SocialPlatform } from "./SocialIcon";

const EXPLORE = [
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Wellness", href: "/wellness" },
  { label: "Experiences", href: "/experiences" },
  { label: "Weddings & Meetings", href: "/weddings" },
  { label: "Explore Nashik", href: "/explore" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Add each profile address to show its icon.
const SOCIALS: { platform: SocialPlatform; href: string | null }[] = [
  { platform: "instagram", href: null },
  { platform: "facebook", href: null },
  { platform: "youtube", href: null },
  { platform: "pinterest", href: null },
];

// Privacy and Terms go back in once the resort supplies the text.
const POLICY_LINKS = [
  { label: "Booking Conditions", href: "/rooms#good-to-know" },
  { label: "Questions", href: "/contact" },
];

const HEADING = "text-label uppercase text-gold";
const LINK = "inline-block py-1.5 transition-colors hover:text-cta-foreground";

// showCta: pages that already end with their own booking prompt turn it off.
export default function Footer({ showCta = true }: { showCta?: boolean }) {
  return (
    <footer className="mt-auto bg-footer pt-3 text-cta-foreground">
      <StarBorder className="text-gold/60" />
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        {showCta ? (
          <div className="flex flex-col items-center pb-20 pt-24 text-center">
            <Emblem className="h-8 w-auto text-gold" />
            <h2 className="mt-6 font-serif text-[1.75rem] font-light sm:text-[2rem]">
              Plan your stay
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-cta-foreground/65">
              Choose your room, or talk to our team about weddings and
              celebrations.
            </p>
            <a
              href="/rooms#booking"
              className="mt-8 rounded-full border border-cta-foreground/40 px-10 py-3.5 text-button uppercase transition-colors hover:bg-cta-foreground hover:text-footer"
            >
              Reserve a room
            </a>
          </div>
        ) : null}

        <div
          id="visit"
          className={`grid scroll-mt-24 grid-cols-1 gap-12 py-16 text-sm sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 ${showCta ? "border-t border-cta-foreground/10" : ""}`}
        >
          <div className="lg:col-span-4">
            <Logo height={52} />
            <p className="mt-6 max-w-[18rem] leading-relaxed text-cta-foreground/65">
              Bon Vivant Lifestyle Resort &amp; Spa, among the vineyards of Nashik,
              dedicated to the art of living well.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className={HEADING}>Explore</p>
            <ul className="mt-4 space-y-0.5 text-cta-foreground/70">
              {EXPLORE.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={LINK}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className={HEADING}>Visit</p>
            <address className="mt-5 space-y-3 not-italic text-cta-foreground/70">
              <p>
                {ADDRESS.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              {RESERVATIONS.phone ? (
                <p>
                  <a
                    href={`tel:${RESERVATIONS.phone.replace(/\s/g, "")}`}
                    className={LINK}
                  >
                    {RESERVATIONS.phone}
                  </a>
                </p>
              ) : null}
              <p>
                <a
                  href="mailto:reservations@bonvivantresort.com"
                  className={`break-all ${LINK}`}
                >
                  reservations@bonvivantresort.com
                </a>
              </p>
            </address>
          </div>

          <div className="lg:col-span-3">
            <p className={HEADING}>News from the estate</p>
            <div className="mt-5">
              <FooterNewsletter />
            </div>
            <div className="mt-8 flex items-center gap-6 text-cta-foreground/70">
              {SOCIALS.map(({ platform, href }) =>
                href ? (
                  <a
                    key={platform}
                    href={href}
                    aria-label={platform}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-gold"
                  >
                    <SocialIcon platform={platform} size={22} />
                  </a>
                ) : null,
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-cta-foreground/10 pb-24 pt-8 text-xs text-cta-foreground/50 md:flex-row md:items-center md:justify-between">
          <span>© 2026 Bon Vivant Resort and Spa Private Limited</span>
          <span>
            Website by{" "}
            <a
              href="https://gubilab.vercel.app/"
              target="_blank"
              rel="noopener"
              className={`text-gold ${LINK}`}
            >
              Gubilab
            </a>
          </span>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {POLICY_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className={LINK}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
