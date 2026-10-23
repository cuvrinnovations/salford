import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import NotchSeparator from '@/components/NotchSeparator';
import LogoWallSection from '@/components/LogoWallSection';
import ProductGridSection from '@/components/ProductGridSection';
import EfficiencyCalculatorSection from '@/components/EfficiencyCalculatorSection';
import FeaturesStepsSection from '@/components/FeaturesStepsSection';
import PlatformExpandableSection from '@/components/PlatformExpandableSection';
import ScrollHighwayJourney from '@/components/ScrollHighwayJourney';
import CorridorMapSection from '@/components/CorridorMapSection';
import NexMileAppSection from '@/components/NexMileAppSection';
import SocietyTrustSection from '@/components/SocietyTrustSection';
import TabbedAccordionSection from '@/components/TabbedAccordionSection';
import FooterHeaderSection from '@/components/FooterHeaderSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#06070B] text-slate-100 flex flex-col relative selection:bg-[#FF9F1C] selection:text-black">
      {/* 1. Minimalist Technical Navigation */}
      <Navbar />

      {/* 2. Hero Section (Terminal Industries Pinned Sequence: Reinvented -> Connected -> Automated) */}
      <HeroSection />

      {/* Signature Terminal Industries Notch Separator with clip-path: var(--d27fb6da) & Travelling Line Animation */}
      <NotchSeparator accentText="SALFORD OS • NH 66 SPARK" />

      {/* 3. Logo Grid / Institutional Authority Strip (Terminal Industries logo-grid-wrapper) */}
      <LogoWallSection />

      {/* 4. Product Problem Grid (Terminal Industries product-grid: Fix one problem today) */}
      <ProductGridSection />

      {/* 5. Interactive Highway Transit Efficiency Calculator (Terminal Industries Yard Efficiency Calculator) */}
      <EfficiencyCalculatorSection />

      {/* 6. Step-by-Step Highway Orchestration (Terminal Industries features-steps 01-04) */}
      <FeaturesStepsSection />

      {/* Signature Notch Separator with Line Animation */}
      <NotchSeparator accentText="350KW ULTRA-FAST CHARGING GRID" />

      {/* 7. Platform Capabilities Accordion (Terminal Industries features-carousel-expandable) */}
      <PlatformExpandableSection />

      {/* 8. Highway Journey Parallax (NH 66 Car Cruise to Salford Oasis) */}
      <ScrollHighwayJourney />

      {/* 9. Interactive NH 66 Kerala Corridor Cities Network */}
      <CorridorMapSection />

      {/* 10. NexMile Mobile App Walkthrough Video & Features */}
      <NexMileAppSection />

      {/* 11. Institutional Multi-State Society Trust (MSCS/CR/1691/2026) */}
      <SocietyTrustSection />

      {/* 12. Tabbed Category FAQs (Terminal Industries tabbed-accordion) */}
      <TabbedAccordionSection />

      {/* Signature Notch Separator */}
      <NotchSeparator accentText="THE HIGHWAY OF THE FUTURE" />

      {/* 13. High-Impact Footer Header & Directory (Terminal Industries footer-header) */}
      <FooterHeaderSection />
    </main>
  );
}

