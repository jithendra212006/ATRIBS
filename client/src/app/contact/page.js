import ContactHero from "@/components/contact/ContactHero";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/home/Footer";
import Navbar from "@/components/home/Navbar";

export default function ContactPage() {
  return (
    <main className="relative w-full flex flex-col min-h-screen bg-neutral-950">
      <Navbar />
      <ContactHero />
      <Contact />
      <Footer />
    </main>
  );
}
