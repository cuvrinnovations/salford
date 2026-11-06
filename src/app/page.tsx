import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import MissionVisionSection from '@/components/MissionVisionSection';
import FactsSection from '@/components/FactsSection';
import ServicesSection from '@/components/ServicesSection';
import WorksSection from '@/components/WorksSection';
import ImpactSection from '@/components/ImpactSection';
import TeamSection from '@/components/TeamSection';
import ContactSection from '@/components/ContactSection';
import FooterSection from '@/components/FooterSection';
import ChatBot from '@/components/ChatBot';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col relative selection:bg-[#ff5f1f] selection:text-white">
      {/* 1. Salford Fixed Top Navigation */}
      <Navbar />

      {/* 2. Salford Fullscreen Hero with Canvas Wave Grid */}
      <HeroSection />

      {/* 3. Section 01: About (Manifesto & Dual Flagship Projects) */}
      <AboutSection />

      {/* 4. Section 02: Mission & Vision (Sovereign Purpose & Horizon 2035) */}
      <MissionVisionSection />

      {/* 5. Facts Counter Parallax (350kW, 4.0 Acres, 30-60 Days, 80% Women) */}
      <FactsSection />

      {/* 6. Section 03: Divisions & Services (Split Alternating Layout) */}
      <ServicesSection />

      {/* 7. Section 04: Works (Editorial News Style Cards & Lightbox) */}
      <WorksSection />

      {/* 8. Section 05: Social Impact (Women Workforce & Green Jobs) */}
      <ImpactSection />

      {/* 9. Section 06: Know Our Team */}
      <TeamSection />

      {/* 10. Section 07: Contact & Statutory Desk */}
      <ContactSection />

      {/* 11. Monumental Architectural Footer Section (Directory, Big SALFORD, SEO/GEO/AEO) */}
      <FooterSection />

      {/* 12. Floating Salford AI Assistant Widget */}
      <ChatBot />
    </main>
  );
}
