/*
 * Design: Corporate Noir — Página principal TecFisDigital
 * Paleta: Navy #0A1628 | Charcoal #1E293B | Gold #C9A84C | Pearl #F1F0EB
 * Tipografia: Playfair Display (headings) | DM Sans (body) | Montserrat (labels)
 */
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A1628]">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
