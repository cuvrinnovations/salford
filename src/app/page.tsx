import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import FactsSection from '@/components/FactsSection';
import ServicesSection from '@/components/ServicesSection';
import WorksSection from '@/components/WorksSection';
import ImpactSection from '@/components/ImpactSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col relative selection:bg-white selection:text-black">
      {/* 1. Blackex Fixed Top Navigation */}
      <Navbar />

      {/* 2. Blackex Fullscreen Hero with Exact Signature Wave Canvas */}
      <HeroSection />

      {/* 3. Section 01: About (Manifesto & Dual Flagship Projects) */}
      <AboutSection />

      {/* 4. Facts Counter Parallax (350kW, 4.0 Acres, 30-60 Days, 80% Women) */}
      <FactsSection />

      {/* 5. Section 02: Divisions & Services (Split Alternating Layout) */}
      <ServicesSection />

      {/* 6. Section 03: Works (Filterable Portfolio Grid & Lightbox) */}
      <WorksSection />

      {/* 7. Section 04: Social Impact (Women Workforce & Green Jobs) */}
      <ImpactSection />

      {/* 8. Section 05: Contact & Statutory Registry */}
      <ContactSection />
    </main>
  );
}
