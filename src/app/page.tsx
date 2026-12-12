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
        <DiscoverNashik />
        <Facilities />
        <WorldGrid />
      </main>
      <Footer />
    </>
  );
}
