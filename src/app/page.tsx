import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import MetricsStrip from '@/components/MetricsStrip';
import AmenitiesBentoSection from '@/components/AmenitiesBentoSection';
import CorridorMapSection from '@/components/CorridorMapSection';
import ModularHomesSection from '@/components/ModularHomesSection';
import WomenImpactSection from '@/components/WomenImpactSection';
import NexMileAppSection from '@/components/NexMileAppSection';
import FooterSection from '@/components/FooterSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col relative selection:bg-white selection:text-black">
      {/* 1. Minimalist Parent Navigation */}
      <Navbar />

      {/* 2. Dual-Project Editorial Hero with Interactive Sketch Animations */}
      <HeroSection />

      {/* 3. Parent Cooperative Statutory Authority Strip */}
      <MetricsStrip />

      {/* 4. PROJECT 01: Salford Highway City (4-Acre Wayside Bento Grid) */}
      <AmenitiesBentoSection />

      {/* 5. PROJECT 01: NH-66 Corridor 5 Regional Hubs Network */}
      <CorridorMapSection />

      {/* 6. PROJECT 02: Salford Smart Modular Homes (Capsule Pods, 30-60 Day Build) */}
      <ModularHomesSection />

      {/* 7. Social Impact: 80% Women Workforce & 5,000 Jobs Mission */}
      <WomenImpactSection />

      {/* 8. NexMile Highway Smart Transit App Walkthrough */}
      <NexMileAppSection />

      {/* 9. Architectural Parent Company Footer */}
      <FooterSection />
    </main>
  );
}
