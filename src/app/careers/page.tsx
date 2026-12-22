import type { Metadata } from "next";
import { Plus } from "lucide-react";
import {
  Briefcase,
  CallBell,
  ChefHat,
  Compass,
  Confetti,
  CookingPot,
  EnvelopeSimple,
  Flag,
  HandHeart,
  Handshake,
  IdentificationCard,
  Key,
  MapPin,
  Medal,
  Megaphone,
  Phone,
  Scales,
  Broom,
  TrendUp,
  UsersFour,
  UsersThree,
  Wine,
  Wrench,
} from "@phosphor-icons/react/dist/ssr";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import CareerForm from "@/components/CareerForm";
import Accordion from "@/components/page/Accordion";
import PageHero from "@/components/page/PageHero";
import SplitFeature from "@/components/page/SplitFeature";
import Statement from "@/components/page/Statement";
import { DEPARTMENTS, HR_EMAIL, HR_PHONE } from "@/lib/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Hospitality jobs in Nashik. Apply for pre-opening and operational roles at Bon Vivant Lifestyle Resort & Spa.",
};

const REASONS = [
  {
    icon: TrendUp,
    title: "Grow professionally",
    text: "Develop your skills through practical exposure, structured training and departmental learning.",
  },
  {
    icon: UsersThree,
    title: "Work with hospitality leaders",
    text: "Collaborate with experienced professionals who understand the standards of premium hotel operations.",
  },
  {
    icon: Key,
    title: "Be part of a pre-opening journey",
    text: "Experience the excitement and responsibility of launching a new lifestyle resort.",
  },
  {
    icon: Confetti,
    title: "Create memorable celebrations",
    text: "Help deliver weddings, social celebrations, corporate events and large-scale banquets.",
  },
  {
    icon: ChefHat,
    title: "Explore culinary excellence",
    text: "Contribute to innovative menus, diverse cuisines and exceptional dining experiences.",
  },
  {
    icon: Compass,
    title: "Develop leadership skills",
    text: "Take ownership, show initiative and progress through performance-based career opportunities.",
  },
  {
    icon: Handshake,
    title: "Build a culture of excellence",
    text: "Work where discipline, teamwork, accountability and guest satisfaction matter.",
  },
];

const QUALITIES = [
  "Strong operational knowledge and professional discipline",
  "Experience in luxury hotels, resorts, banquets or destination weddings",
  "A hands-on approach to departmental responsibilities",
  "Strong team-building and leadership capabilities",
  "Financial awareness and cost-control discipline",
  "A genuine passion for guest satisfaction",
  "The ability to work in a dynamic pre-opening environment",
];

const APPLICANTS = [
  "Hotel management graduates and diploma holders",
  "Experienced hospitality professionals",
  "Luxury hotel and resort professionals",
  "Destination wedding and banquet specialists",
  "Restaurant and culinary professionals",
  "Freshers with a positive attitude and willingness to learn",
  "Candidates seeking hospitality jobs in Nashik and Maharashtra",
];

const VALUES = [
  {
    icon: HandHeart,
    title: "Guest first",
    text: "Every interaction is an opportunity to create a memorable experience.",
  },
  {
    icon: Flag,
    title: "Ownership",
    text: "We encourage employees to take responsibility for their actions, decisions and results.",
  },
  {
    icon: Scales,
    title: "Integrity",
    text: "We believe in honesty, transparency and professional ethics.",
  },
  {
    icon: UsersFour,
    title: "Teamwork",
    text: "Great hospitality is achieved through collaboration and mutual respect.",
  },
  {
    icon: Medal,
    title: "Excellence",
    text: "We continuously improve our standards, skills and service delivery.",
  },
];

// Same order as DEPARTMENTS.
const DEPARTMENT_ICONS = [
  Briefcase,
  CallBell,
  Broom,
  Wine,
  CookingPot,
  Megaphone,
  Wrench,
  IdentificationCard,
];

const LEARNING = [
  "Departmental induction and orientation",
  "Standard Operating Procedures (SOPs)",
  "Grooming and professional conduct",
  "Guest handling and service excellence",
  "Food safety and hygiene training",
  "Fire safety and emergency preparedness",
  "Leadership and supervisory development",
  "Cross-departmental learning",
  "Performance evaluation and career progression",
];

const FAQ = [
  {
    title: "How can I apply for a job at Bon Vivant?",
    detail: `Use the application form on this page and attach your updated resume to the email it opens. You can also email ${HR_EMAIL} or call ${HR_PHONE}.`,
  },
  {
    title: "Is Bon Vivant hiring for pre-opening positions?",
    detail: "We invite applications from qualified hospitality professionals for pre-opening and operational requirements across departments. Current vacancies depend on recruitment requirements.",
  },
  {
    title: "Are freshers eligible to apply?",
    detail: "Yes. Hospitality graduates, diploma holders and enthusiastic freshers may apply for suitable entry-level positions and trainee opportunities.",
  },
  {
    title: "Which departments offer career opportunities?",
    detail: "Hotel operations, front office, housekeeping, food and beverage service, culinary production, sales and marketing, revenue management, engineering, human resources, finance and administration.",
  },
  {
    title: "Are there opportunities in destination weddings and banquets?",
    detail: "Yes. As a lifestyle resort focused on celebrations, we offer opportunities in wedding planning, banquet operations, MICE, event management and large-scale catering.",
  },
  {
    title: "Where is Bon Vivant located?",
    detail: "Bon Vivant Lifestyle Resort & Spa is in Nashik, Maharashtra, India.",
  },
  {
    title: "How will shortlisted candidates be contacted?",
    detail: "Our Human Resources or recruitment team will contact shortlisted applicants through official channels.",
  },
];

const H2 = "font-serif text-[1.75rem] font-light leading-snug text-foreground sm:text-[2rem]";
const BODY = "text-sm leading-loose text-foreground/70";
const LINK = "inline-block py-1.5 underline decoration-gold underline-offset-4 hover:text-cta";

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 border-b border-foreground/10">
      {items.map((item) => (
        <li key={item} className="border-t border-foreground/10 py-3 text-sm text-foreground/75">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function CareersPage() {
  return (
    <>
      <Header overlay />
      <main className="flex-1">
        <PageHero
          image="/images/resort/restaurant.jpg"
          alt="The restaurant at Bon Vivant"
          title="Careers at Bon Vivant"
          line="Build your career. Create extraordinary experiences."
        />

        <Statement title="Where hospitality meets opportunity">
          Exceptional hospitality begins with exceptional people. Whether you are
          an experienced hotelier or ready to begin your career, Bon Vivant is a
          place to learn, grow and make a difference.
        </Statement>

        <section className="mx-auto max-w-[1280px] px-6 pb-24 sm:px-10">
          <Reveal>
            <h2 className={`text-center ${H2}`}>Why build your career here</h2>
          </Reveal>
          <div className="mt-14 flex flex-wrap justify-center gap-y-14 text-center">
            {REASONS.map((item, i) => (
              <Reveal
                key={item.title}
                delay={(i % 4) * 0.1}
                className="w-full px-4 sm:w-1/2 lg:w-1/4"
              >
                <item.icon
                  size={52}
                  weight="thin"
                  aria-hidden
                  className="mx-auto mb-5 text-gold"
                />
                <h3 className="text-base font-medium tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-foreground/65">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="openings" className="scroll-mt-20 bg-[#ece5d3] px-6 py-24 sm:px-10">
          <div className="mx-auto max-w-[900px]">
            <h2 className={`text-center ${H2}`}>Discover your opportunities</h2>
            <p className={`mx-auto mt-4 max-w-lg text-center ${BODY}`}>
              We invite applications for current and upcoming vacancies across
              these departments.
            </p>
            <div className="stay-accordion mt-12 border-b border-foreground/15">
              {DEPARTMENTS.map((department, i) => {
                const Icon = DEPARTMENT_ICONS[i];
                return (
                <details
                  key={department.title}
                  name="departments"
                  open={i === 0}
                  className="group border-t border-foreground/15"
                >
                  <summary className="flex list-none items-center justify-between gap-6 py-6 text-base text-foreground transition-colors hover:text-cta [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center gap-4">
                      <Icon size={28} weight="thin" aria-hidden className="shrink-0 text-gold" />
                      {department.title}
                    </span>
                    <Plus
                      size={18}
                      strokeWidth={1.25}
                      className="shrink-0 text-gold transition-transform duration-300 group-open:rotate-45"
                    />
                  </summary>
                  <div className="pb-8 sm:pl-11">
                    <p className="max-w-xl text-sm leading-relaxed text-foreground/65">
                      {department.text}
                    </p>
                    <ul className="mt-5 grid gap-x-8 gap-y-2 text-sm text-foreground sm:grid-cols-2">
                      {department.roles.map((role) => (
                        <li key={role}>{role}</li>
                      ))}
                    </ul>
                  </div>
                </details>
                );
              })}
            </div>
          </div>
        </section>

        <SplitFeature
          image="/images/resort/bakery.jpg"
          alt="The bakery at Bon Vivant"
          eyebrow="Pre-opening careers"
          title="An opportunity to build, not just operate"
          text="Join our pre-opening team to establish operational standards, develop departmental SOPs, build teams, run training programmes and create the service culture of a new destination."
          link={{ label: "Apply now", href: "#apply" }}
        />

        <section className="mx-auto grid max-w-[1100px] gap-16 px-6 py-24 sm:px-10 md:grid-cols-2">
          <Reveal>
            <h2 className={H2}>What we look for</h2>
            <List items={QUALITIES} />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className={H2}>Who should apply</h2>
            <List items={APPLICANTS} />
            <p className="mt-4 text-xs text-muted">
              Relevant experience and qualifications depend on the individual position.
            </p>
          </Reveal>
        </section>

        <section className="bg-[#ece5d3] px-6 py-24 text-center sm:px-10">
          <h2 className={H2}>Our workplace philosophy</h2>
          <p className={`mx-auto mt-4 max-w-lg ${BODY}`}>
            Hospitality is not merely a profession. It is a commitment to creating
            experiences that people remember.
          </p>
          <div className="mx-auto mt-14 grid max-w-[1200px] gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <item.icon size={44} weight="thin" aria-hidden className="mx-auto mb-4 text-gold" />
                <h3 className="text-base font-medium tracking-tight text-foreground">{item.title}</h3>
                <p className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-foreground/65">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[900px] px-6 py-24 sm:px-10">
          <h2 className={`text-center ${H2}`}>Learning and career growth</h2>
          <p className={`mx-auto mt-4 max-w-lg text-center ${BODY}`}>
            We invest in our people, and encourage you to take on greater
            responsibility as you grow with us.
          </p>
          <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {LEARNING.map((item) => (
              <li key={item} className="border-t border-border py-3.5 text-sm text-foreground/75">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="apply" className="scroll-mt-20 bg-[#ece5d3] px-6 py-24 sm:px-10">
          <div className="mx-auto grid max-w-[1100px] gap-16 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className={H2}>Start your journey with Bon Vivant</h2>
              <p className={`mt-5 ${BODY}`}>
                Send us your details and updated resume. Only shortlisted
                candidates will be contacted.
              </p>
              <dl className="mt-8 space-y-5 text-sm">
                <div className="flex gap-4">
                  <EnvelopeSimple size={24} weight="thin" aria-hidden className="mt-0.5 shrink-0 text-gold" />
                  <div className="min-w-0">
                    <dt className="text-label uppercase text-muted">Email</dt>
                    <dd className="mt-1"><a href={`mailto:${HR_EMAIL}`} className={`break-all ${LINK}`}>{HR_EMAIL}</a></dd>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone size={24} weight="thin" aria-hidden className="mt-0.5 shrink-0 text-gold" />
                  <div className="min-w-0">
                    <dt className="text-label uppercase text-muted">Mobile</dt>
                    <dd className="mt-1"><a href={`tel:${HR_PHONE.replace(/\s/g, "")}`} className={LINK}>{HR_PHONE}</a></dd>
                  </div>
                </div>
                <div className="flex gap-4">
                  <MapPin size={24} weight="thin" aria-hidden className="mt-0.5 shrink-0 text-gold" />
                  <div className="min-w-0">
                    <dt className="text-label uppercase text-muted">Location</dt>
                    <dd className="mt-1">Nashik, Maharashtra, India</dd>
                  </div>
                </div>
              </dl>
              <p className="mt-10 border-l-2 border-gold pl-4 text-xs leading-loose text-foreground/75">
                <strong className="font-medium text-foreground">Important recruitment notice:</strong>{" "}
                Bon Vivant Lifestyle Resort &amp; Spa does not authorise any
                individual or agency to collect money from candidates in exchange
                for employment, interviews or job offers. Recruitment is conducted
                through official channels only.
              </p>
            </div>
            <CareerForm />
          </div>
        </section>

        <section className="mx-auto max-w-[900px] px-6 py-24 sm:px-10">
          <h2 className={`text-center ${H2}`}>Questions about careers</h2>
          <Accordion name="careers-faq" items={FAQ} className="mt-10" />
        </section>
      </main>
      <Footer showCta={false} />
    </>
  );
}
