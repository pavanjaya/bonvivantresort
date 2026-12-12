import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import TwoColumnFeature from "@/components/TwoColumnFeature";
import SeasonalExperiences from "@/components/SeasonalExperiences";
import DiscoverNashik from "@/components/DiscoverNashik";
import Facilities from "@/components/Facilities";
import WorldGrid from "@/components/WorldGrid";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import SplitFeature from "@/components/page/SplitFeature";

export default function Home() {
  return (
    <>
      <Header overlay />
      <main className="flex-1">
        <Hero />
        <Reveal>
          <Intro />
        </Reveal>
        <TwoColumnFeature />
        <SeasonalExperiences />
        <SplitFeature
          image="/images/resort/bar.jpg"
          alt="The restaurant and bar at Bon Vivant"
          eyebrow="Dining"
          title="Long tables, local wine"
          text="Maharashtrian favourites, Indian classics and simple European plates, with dinner among the vines on request."
          link={{ label: "Explore dining", href: "/dining" }}
        />
        <DiscoverNashik />
        <Facilities />
        <WorldGrid />
      </main>
      <Footer />
    </>
  );
}
