import Logo from "./Logo";
import FooterNewsletter from "./FooterNewsletter";
import SocialIcon, { SocialPlatform } from "./SocialIcon";

const EXPLORE = [
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Weddings & Meetings", href: "/weddings" },
  { label: "Explore Nashik", href: "/explore" },
  { label: "Wine & Vineyards", href: "/explore#wine" },
  { label: "Temples & Heritage", href: "/explore#spiritual" },
  { label: "When to Visit", href: "/explore#when" },
  { label: "Getting Here", href: "/explore#getting-here" },
];

const ADDRESS = [
  "Bon Vivant Resort & Spa",
  "Gangapur–Savargaon Road",
  "Nashik, Maharashtra 422222",
  "India",
];

const SOCIALS: SocialPlatform[] = [
  "instagram",
  "facebook",
  "youtube",
  "pinterest",
];

const POLICY_LINKS = [
  "Booking Conditions",
  "Privacy & Cookie Policy",
  "Terms of Use",
  "Frequent Questions",
  "Careers",
  "Contact Us",
];

const HEADING = "text-xs uppercase tracking-normal text-gold";
const LINK = "hover:text-cta-foreground";

export default function Footer() {
  return (
    <footer className="mt-auto bg-footer text-cta-foreground">
      <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 px-6 py-14 sm:flex-row sm:items-center sm:px-10">
        <div>
          <h2 className="font-serif text-3xl font-light sm:text-4xl">
            Plan your stay
          </h2>
          <p className="mt-2 max-w-md text-sm text-cta-foreground/70">
            Choose your room, or speak to our team about weddings, events and
            tailor-made stays in Nashik.
          </p>
        </div>
        <a
          href="/rooms#booking"
          className="shrink-0 rounded-full bg-cta-foreground px-10 py-4 text-xs uppercase tracking-normal text-footer transition-colors hover:bg-gold hover:text-cta-foreground"
        >
          Reserve a Room
        </a>
      </div>

      <div className="mx-auto max-w-[1600px] px-6 py-10 sm:px-10">
        <p className={HEADING}>Sign up for news &amp; updates</p>
        <div className="mt-4">
          <FooterNewsletter />
        </div>
      </div>

      <div
        id="visit"
        className="mx-auto grid max-w-[1600px] scroll-mt-24 grid-cols-1 gap-10 px-6 py-14 text-sm sm:grid-cols-2 sm:px-10 lg:grid-cols-4"
      >
        <div>
          <Logo height={44} />
          <p className="mt-5 max-w-[16rem] text-cta-foreground/70">
            A resort among the vineyards of Nashik, dedicated to the
            art of living well.
          </p>
        </div>

        <div>
          <p className={HEADING}>Explore</p>
          <ul className="mt-4 space-y-2 text-cta-foreground/70">
            {EXPLORE.map((item) => (
              <li key={item.label}>
                <a href={item.href} className={LINK}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={HEADING}>Contact</p>
          <ul className="mt-4 space-y-2 text-cta-foreground/70">
            <li>
              <a href="tel:+912530000000" className={LINK}>
                +91 253 000 0000
              </a>
            </li>
            <li>
              <a href="mailto:reservations@bonvivantresort.com" className={LINK}>
                reservations@bonvivantresort.com
              </a>
            </li>
            <li className="pt-2">
              {ADDRESS.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </li>
          </ul>
        </div>

        <div>
          <p className={HEADING}>Connect</p>
          <div className="mt-4 flex items-center gap-5 text-cta-foreground/70">
            {SOCIALS.map((platform) => (
              <a
                key={platform}
                href="#"
                aria-label={platform}
                className="hover:text-gold"
              >
                <SocialIcon platform={platform} size={28} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-6 py-8 text-xs text-cta-foreground/60 sm:px-10">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {POLICY_LINKS.map((label) => (
              <li key={label}>
                <a href="#" className={LINK}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <span>© 2026 Bon Vivant Hospitality Pvt. Ltd. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
