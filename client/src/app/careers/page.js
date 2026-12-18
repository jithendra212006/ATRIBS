import Navbar from "@/components/home/Navbar";
import CarreersHero from "@/components/careers/CareersHero";
import CareersBenefits from "@/components/careers/CareersBenefits";
import Footer from "@/components/home/Footer";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen w-full bg-black text-white">
      <Navbar />
      <CarreersHero />
      <CareersBenefits />
      <Footer />
    </main>
  );
}
