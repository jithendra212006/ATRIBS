import Navbar from "@/components/home/Navbar";
import ServicesHero from "@/components/services/ServicesHero";
import Services from "@/components/services/Services";
import Footer from "@/components/home/Footer";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen w-full bg-black text-white">
      <Navbar />
      <ServicesHero />
      <Services />
      <Footer />
    </main>
  );
}
