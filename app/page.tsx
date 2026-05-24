import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import LogoCarousel from "@/components/sections/LogoCarousel";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import WhyHireMeSection from "@/components/sections/WhyHireMeSection";
import WorkSkillsSection from "@/components/sections/WorkSkillsSection";
import WorkProcessSection from "@/components/sections/WorkProcessSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <LogoCarousel />
        <AboutSection />
        <ServicesSection />
        <WhyHireMeSection />
        <WorkSkillsSection />
        <WorkProcessSection />
        <PortfolioSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
