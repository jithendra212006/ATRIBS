import Navbar from "@/components/home/Navbar";
import AboutHero from "@/components/about/AboutHero";
import AtribsStoryBook from "@/components/Story/AtribsStoryBook";
import AboutTeam from "@/components/about/AboutTeam";
import Footer from "@/components/home/Footer";
import WhatWeDo from "@/components/about/WhatWeDo";
import AtribsMeaning from "@/components/about/AtribsMeaning";
import WhoWeAre from "@/components/about/WhoWeAre";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen w-full bg-black text-white">
      <Navbar />
      <AboutHero />
      <AtribsStoryBook />
      <AtribsMeaning />
      <WhatWeDo />
      <WhoWeAre />
      <AboutTeam />
      <Footer />
    </main>
  );
}
