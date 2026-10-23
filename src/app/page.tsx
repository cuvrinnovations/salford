import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ScrollHighwayJourney from '@/components/ScrollHighwayJourney';
import CampusBentoGrid from '@/components/CampusBentoGrid';
import CorridorMapSection from '@/components/CorridorMapSection';
import NexMileAppSection from '@/components/NexMileAppSection';
import SocietyTrustSection from '@/components/SocietyTrustSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#06070B] text-slate-100 flex flex-col relative selection:bg-[#FF9F1C] selection:text-black">
      {/* Sticky Glassmorphic Navigation */}
      <Navbar />

      {/* Hero Section with Ambient Flares & Live Metrics */}
      <HeroSection />

      {/* GSAP Scroll-Driven Highway Journey Parallax Experience */}
      <ScrollHighwayJourney />

      {/* 4-Acre Wayside City Bento Grid Amenities */}
      <CampusBentoGrid />

      {/* Interactive NH 66 Kerala Corridor Network Map */}
      <CorridorMapSection />

      {/* NexMile Super-App Showcase with 1080p Video */}
      <NexMileAppSection />

      {/* Institutional Multi-State Society Governance & Accreditations */}
      <SocietyTrustSection />

      {/* Full Dark Footer with 24/7 SOS Hotline & Directory */}
      <Footer />
    </main>
  );
}
