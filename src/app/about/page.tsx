import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ClosingBanner from "@/components/page/ClosingBanner";
import LogoStory from "@/components/page/LogoStory";
import PageHero from "@/components/page/PageHero";
import SplitFeature from "@/components/page/SplitFeature";
import Statement from "@/components/page/Statement";
import { ADDRESS } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About",
  description:
    "The idea behind Bon Vivant Lifestyle Resort & Spa, a 70-room resort in Nashik dedicated to the art of living well.",
};

// The tone follows the brand guideline. History, people, mission and vision are
// left out until the resort supplies them.
const EXPECT = [
  {
    title: "Unhurried days",
    text: "Quiet mornings, long afternoons and no timetable to keep.",
  },
  {
    title: "A taste of Nashik",
    text: "The cooking of Maharashtra, local wines and the stories of an old river city.",
  },
  {
    title: "Room to rest",
    text: "Calm rooms, warm oil and evenings that ask nothing of you.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header overlay />
      <main className="flex-1">
        <PageHero
          image="/images/resort/night-exterior.jpg"
          alt="Bon Vivant lit up in the evening"
          title="About Bon Vivant"
          line="The art of living well, in Nashik's wine country."
        />

        <Statement title="A place to remember who you are">
          Long lunches, quiet mornings and evenings that run late. Come to rest,
          eat well and see Nashik at your own pace.
        </Statement>

        <SplitFeature
          image="/images/resort/foyer.jpg"
          alt="The arched foyer with its gold staircase"
          eyebrow="Our idea"
          title="Where culture feels like comfort"
          text="Indian heritage and modern refinement, side by side. The food of this region, its wines, its river and its temples are close at hand, with room to rest between them."
          link={{ label: "Explore Nashik", href: "/explore" }}
        />

        <section className="mx-auto max-w-[1280px] px-6 py-24 sm:px-10">
          <Reveal>
            <h2 className="text-center font-serif text-[1.75rem] font-light text-foreground sm:text-[2rem]">
              What to expect
            </h2>
            <div className="mt-14 grid gap-12 text-center sm:grid-cols-3">
              {EXPECT.map((item) => (
                <div key={item.title}>
                  <h3 className="font-serif text-xl font-light text-foreground">
                    {item.title}
                  </h3>
                  <span className="mx-auto mt-4 block h-px w-10 bg-gold" />
                  <p className="mx-auto mt-4 max-w-[18rem] text-sm leading-loose text-foreground/70">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <SplitFeature
          reverse
          image="/images/resort/pool.jpg"
          alt="The pool and loungers at Bon Vivant"
          eyebrow="The place"
          title="Seventy rooms in Nashik"
          text="Bon Vivant Lifestyle Resort & Spa brings together rooms and suites, dining, a pool, wellness and space for weddings and meetings."
          facts={[
            ["Room types", "Standard and Suite"],
            ["Address", ADDRESS.join(", ")],
          ]}
          link={{ label: "See the rooms", href: "/rooms" }}
        />

        <LogoStory />

        <ClosingBanner
          image="/images/resort/restaurant-window.jpg"
          alt="Tables beside tall windows in the restaurant"
          title="Come and live well"
          text="Choose your room, or write to us about what you have in mind."
          primary={{ label: "Reserve a room", href: "/rooms#booking" }}
          secondary={{ label: "Contact us", href: "/contact" }}
        />
      </main>
      <Footer showCta={false} />
    </>
  );
}
