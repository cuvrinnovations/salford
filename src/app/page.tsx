import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import MetricsStrip from '@/components/MetricsStrip';
import AmenitiesBentoSection from '@/components/AmenitiesBentoSection';
import CorridorMapSection from '@/components/CorridorMapSection';
import NexMileAppSection from '@/components/NexMileAppSection';
import FooterSection from '@/components/FooterSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col relative selection:bg-white selection:text-black">
      {/* 1. Minimalist Navigation */}
      <Navbar />

      {/* 2. Hero Section */}
      <HeroSection />

      {/* 3. Key Authority & Metrics Strip */}
      <MetricsStrip />

      {/* 4. Amenities Bento Grid */}
      <AmenitiesBentoSection />

      {/* 5. Corridor Network Interactive Hubs */}
      <CorridorMapSection />

      {/* 6. NexMile Mobile App Walkthrough */}
      <NexMileAppSection />

      {/* 7. Modern Minimalist Footer */}
      <FooterSection />
    </main>
  );
}
