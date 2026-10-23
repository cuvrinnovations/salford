'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BatteryCharging, Compass, Navigation2, Shield, Utensils, Zap, MapPin, Gauge } from 'lucide-react';

export default function ScrollHighwayJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  // Milestone refs
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const card4Ref = useRef<HTMLDivElement>(null);

  // Background layers
  const aerialBgRef = useRef<HTMLDivElement>(null);
  const cabinOverlayRef = useRef<HTMLDivElement>(null);
  const entranceBgRef = useRef<HTMLDivElement>(null);

  // Telemetry state for HUD
  const [journeyProgress, setJourneyProgress] = useState(0);
  const [speed, setSpeed] = useState(110);
  const [distanceLeft, setDistanceLeft] = useState('18.4 km');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress;
            setJourneyProgress(Math.round(p * 100));

            // Dynamic HUD calculations based on scroll
            if (p < 0.3) {
              setSpeed(Math.round(110 - p * 30));
              setDistanceLeft(`${(18.4 * (1 - p * 0.8)).toFixed(1)} km`);
            } else if (p < 0.7) {
              setSpeed(Math.round(85 - (p - 0.3) * 50));
              setDistanceLeft(`${(8.2 * (1 - (p - 0.3) / 0.4)).toFixed(1)} km`);
            } else {
              setSpeed(Math.max(0, Math.round(35 * (1 - (p - 0.7) / 0.3))));
              setDistanceLeft('0.0 km (Arrived)');
            }
          },
        },
      });

      // 1. Initial State: Card 1 visible, others hidden
      gsap.set(card1Ref.current, { opacity: 1, y: 0, scale: 1, pointerEvents: 'auto' });
      gsap.set(card2Ref.current, { opacity: 0, y: 30, scale: 0.96, pointerEvents: 'none' });
      gsap.set(card3Ref.current, { opacity: 0, y: 30, scale: 0.96, pointerEvents: 'none' });
      gsap.set(card4Ref.current, { opacity: 0, y: 30, scale: 0.96, pointerEvents: 'none' });

      gsap.set(cabinOverlayRef.current, { opacity: 0 });
      gsap.set(entranceBgRef.current, { opacity: 0 });

      // Car movement down the screen and forward perspective
      tl.to(carRef.current, {
        y: '18vh',
        scale: 1.12,
        duration: 3,
        ease: 'power1.inOut',
      }, 0);

      // Background aerial parallax zoom
      tl.to(aerialBgRef.current, {
        scale: 1.25,
        y: '-10%',
        duration: 3,
        ease: 'none',
      }, 0);

      // Card 1 -> Card 2 transition (Cruising to In-Cabin Sync)
      tl.to(card1Ref.current, { opacity: 0, y: -30, scale: 0.96, duration: 0.6, pointerEvents: 'none' }, 0.6);
      tl.to(cabinOverlayRef.current, { opacity: 0.55, duration: 0.8 }, 0.7);
      tl.to(card2Ref.current, { opacity: 1, y: 0, scale: 1, duration: 0.8, pointerEvents: 'auto' }, 0.8);

      // Card 2 -> Card 3 transition (Cabin to Highway Exit Approach)
      tl.to(card2Ref.current, { opacity: 0, y: -30, scale: 0.96, duration: 0.6, pointerEvents: 'none' }, 1.5);
      tl.to(cabinOverlayRef.current, { opacity: 0, duration: 0.6 }, 1.6);
      tl.to(card3Ref.current, { opacity: 1, y: 0, scale: 1, duration: 0.8, pointerEvents: 'auto' }, 1.7);

      // Car slows down and pulls toward exit lane
      tl.to(carRef.current, {
        x: '6vw',
        y: '26vh',
        scale: 1.2,
        duration: 1.5,
        ease: 'power2.out',
      }, 1.6);

      // Card 3 -> Card 4 transition (Exit into Grand Salford Entrance)
      tl.to(card3Ref.current, { opacity: 0, y: -30, scale: 0.96, duration: 0.6, pointerEvents: 'none' }, 2.3);
      tl.to(entranceBgRef.current, { opacity: 1, duration: 1.0 }, 2.4);
      tl.to(card4Ref.current, { opacity: 1, y: 0, scale: 1, duration: 0.8, pointerEvents: 'auto' }, 2.5);

      // Car docks into Salford Gateway
      tl.to(carRef.current, {
        x: '0vw',
        y: '32vh',
        scale: 1.05,
        opacity: 0.25,
        filter: 'blur(3px)',
        duration: 1,
        ease: 'power2.out',
      }, 2.6);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative w-full h-[380vh] bg-[#06070B] text-white"
    >
      {/* Pinned Viewport Container */}
      <div
        ref={trackRef}
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between select-none"
      >
        {/* Layer 1: Background Aerial Highway Image */}
        <div
          ref={aerialBgRef}
          className="absolute inset-0 w-full h-[120%] -top-[10%] pointer-events-none will-change-transform z-0"
        >
          <Image
            src="/assets/nh66_aerial.jpg"
            alt="National Highway 66 Kerala Aerial View"
            fill
            className="object-cover object-center brightness-[0.55] contrast-[1.12]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06070B] via-black/40 to-[#06070B]/90" />
        </div>

        {/* Layer 2: In-Cabin Overlay */}
        <div
          ref={cabinOverlayRef}
          className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-[1]"
        >
          <Image
            src="/assets/family_interior.jpg"
            alt="Family cruising smoothly in car interior"
            fill
            className="object-cover object-center mix-blend-screen opacity-70 filter blur-[1px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#06070B]/80 via-transparent to-[#06070B]" />
        </div>

        {/* Layer 3: Salford Entrance Gateway Image */}
        <div
          ref={entranceBgRef}
          className="absolute inset-0 pointer-events-none transition-opacity duration-700 z-[2]"
        >
          <Image
            src="/assets/entrance_arch.jpg"
            alt="Salford Future Highway City Grand Entrance"
            fill
            className="object-cover object-center brightness-[0.75] contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06070B] via-transparent to-[#06070B]/80" />
        </div>

        {/* Dynamic Road Perspective Grid & Speed Beams */}
        <div className="absolute inset-0 pointer-events-none z-[3] overflow-hidden">
          {/* Vanishing road perspective lines */}
          <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[600px] sm:w-[900px] h-[70vh] border-x-2 border-orange-500/20 [mask-image:linear-gradient(to_top,black,transparent)]" />
          <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[300px] sm:w-[450px] h-[65vh] border-x border-dashed border-white/20 [mask-image:linear-gradient(to_top,black,transparent)]" />
          
          {/* Animated Center Dash Lane */}
          <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-1.5 h-full bg-[linear-gradient(to_bottom,transparent_50%,rgba(255,159,28,0.6)_50%)] bg-[length:100%_40px] opacity-70 animate-[dash-route_0.8s_linear_infinite]" />
        </div>

        {/* Top HUD: Real-Time Corridor Telemetry */}
        <div className="relative z-20 pt-20 sm:pt-24 px-4 sm:px-8 max-w-7xl mx-auto w-full">
          <div className="flex flex-wrap items-center justify-between gap-4 p-3 sm:p-4 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 shadow-2xl">
            {/* Live Location Marker */}
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-orange-500/20 border border-orange-500/40 text-orange-400">
                <Navigation2 className="w-5 h-5 animate-pulse" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-widest">
                  Active Corridor
                </p>
                <p className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                  NH 66 Kerala Coastal Expressway
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </p>
              </div>
            </div>

            {/* Live Telemetry Metrics */}
            <div className="flex items-center gap-4 sm:gap-6 font-mono text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-orange-400" />
                <div>
                  <span className="text-slate-400 text-[10px] block font-sans">CORRIDOR SPEED</span>
                  <span className="text-white font-bold">{speed} <span className="text-[10px] text-slate-400 font-sans">km/h</span></span>
                </div>
              </div>

              <div className="h-6 w-px bg-white/15 hidden sm:block" />

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <div>
                  <span className="text-slate-400 text-[10px] block font-sans">DISTANCE TO SALFORD</span>
                  <span className="text-cyan-300 font-bold">{distanceLeft}</span>
                </div>
              </div>

              <div className="h-6 w-px bg-white/15 hidden sm:block" />

              <div className="flex items-center gap-2">
                <BatteryCharging className="w-4 h-4 text-emerald-400" />
                <div>
                  <span className="text-slate-400 text-[10px] block font-sans">EV RESERVATION</span>
                  <span className="text-emerald-400 font-bold">Bay #04 Ready</span>
                </div>
              </div>
            </div>

            {/* Scroll Progress Bar */}
            <div className="w-full sm:w-48 flex flex-col gap-1">
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>SCROLL JOURNEY</span>
                <span className="text-orange-400 font-bold">{journeyProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  ref={progressLineRef}
                  className="h-full bg-nex-gradient transition-all duration-100 ease-out"
                  style={{ width: `${journeyProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Center: The Vehicle cruising down the highway */}
        <div
          ref={carRef}
          className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none will-change-transform flex flex-col items-center"
        >
          {/* Volumetric Headlight Beams */}
          <div className="relative w-48 sm:w-64 h-24 -mb-6 pointer-events-none">
            <div className="absolute top-0 left-6 w-24 h-36 bg-gradient-to-t from-transparent via-amber-300/15 to-transparent -rotate-12 blur-lg [mask-image:linear-gradient(to_top,transparent,black)]" />
            <div className="absolute top-0 right-6 w-24 h-36 bg-gradient-to-t from-transparent via-amber-300/15 to-transparent rotate-12 blur-lg [mask-image:linear-gradient(to_top,transparent,black)]" />
          </div>

          {/* Futuristic EV Vehicle Silhouette Graphic */}
          <div className="relative w-28 sm:w-36 h-56 sm:h-72 drop-shadow-[0_20px_40px_rgba(255,159,28,0.4)]">
            <svg
              viewBox="0 0 140 280"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)]"
            >
              {/* Outer Car Body - Glossy Obsidian with Amber Accent Trim */}
              <path
                d="M32 45 C32 20, 52 10, 70 10 C88 10, 108 20, 108 45 L114 90 C118 115, 122 170, 116 220 C112 250, 95 268, 70 268 C45 268, 28 250, 24 220 C18 170, 22 115, 26 90 Z"
                fill="#0F131D"
                stroke="#FF9F1C"
                strokeWidth="2.5"
              />

              {/* Panoramic Glass Roof */}
              <path
                d="M40 65 C40 50, 52 42, 70 42 C88 42, 100 50, 100 65 L104 150 C104 165, 96 175, 70 175 C44 175, 36 165, 36 150 Z"
                fill="url(#glassRoofGrad)"
                stroke="#00E5FF"
                strokeWidth="1.2"
                strokeOpacity="0.7"
              />

              {/* Hood Aero Ribbons */}
              <path d="M48 30 L54 60" stroke="#FF9F1C" strokeWidth="1.5" strokeOpacity="0.8" />
              <path d="M92 30 L86 60" stroke="#FF9F1C" strokeWidth="1.5" strokeOpacity="0.8" />

              {/* Ultra-bright LED Lightbar (Front) */}
              <path d="M42 22 Q70 16 98 22" stroke="#FFF" strokeWidth="4" strokeLinecap="round" />
              <path d="M38 24 L32 30" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" />
              <path d="M102 24 L108 30" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" />

              {/* Side Mirrors */}
              <path d="M22 80 L10 75 L12 85 Z" fill="#FF9F1C" />
              <path d="M118 80 L130 75 L128 85 Z" fill="#FF9F1C" />

              {/* Rear Aerodynamic Spoiler and Crimson Taillight Strip */}
              <path d="M34 252 Q70 260 106 252" stroke="#E71D36" strokeWidth="5" strokeLinecap="round" />
              <circle cx="70" cy="256" r="3" fill="#FF9F1C" />

              {/* Subtle Interior Glow */}
              <circle cx="70" cy="115" r="14" fill="#00E5FF" fillOpacity="0.25" filter="blur(6px)" />

              <defs>
                <linearGradient id="glassRoofGrad" x1="70" y1="42" x2="70" y2="175" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0B1C2D" stopOpacity="0.95" />
                  <stop offset="0.5" stopColor="#053B50" stopOpacity="0.8" />
                  <stop offset="1" stopColor="#09182A" stopOpacity="0.95" />
                </linearGradient>
              </defs>
            </svg>

            {/* Glowing Ground Effect Underglow */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-gradient-to-r from-orange-500/40 via-red-500/40 to-orange-500/40 rounded-full blur-md" />
          </div>
        </div>

        {/* Milestone Narrative Storyboard Cards */}
        <div className="relative z-20 pb-10 sm:pb-14 px-4 sm:px-8 max-w-4xl mx-auto w-full">
          <div className="grid grid-cols-1 grid-rows-1">
            {/* Card 1: NH 66 Coastal Expressway */}
            <div
              ref={card1Ref}
              className="col-start-1 row-start-1 glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 font-mono text-xs font-semibold uppercase tracking-wider border border-orange-500/30">
                  01 • Highway Corridor
                </span>
                <span className="text-xs text-slate-400">NH 66 6-Lane Expressway</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                A New Era of Highway Travel on <span className="text-nex-gradient">NH 66</span>
              </h3>
              <p className="mt-2 text-slate-300 text-sm sm:text-base leading-relaxed">
                Cruising down Kerala’s freshly upgraded 6-lane National Highway 66.
                Smooth black asphalt, tropical palm-lined vistas, and high-speed transit connecting Kochi to Kozhikode and beyond.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-orange-400 font-semibold">
                <span>Scroll down to continue the journey</span>
                <span className="animate-bounce font-mono">↓</span>
              </div>
            </div>

            {/* Card 2: In-Cabin Telemetry & NexMile Sync */}
            <div
              ref={card2Ref}
              className="col-start-1 row-start-1 glass-card rounded-3xl p-6 sm:p-8 border border-cyan-500/30 shadow-2xl transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs font-semibold uppercase tracking-wider border border-cyan-500/30">
                  02 • Smart In-Cabin Sync
                </span>
                <span className="text-xs text-slate-400">Connected Infotainment Hub</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                NexMile Super-App Coordinates Every Mile
              </h3>
              <p className="mt-2 text-slate-300 text-sm sm:text-base leading-relaxed">
                The family relaxes inside the quiet cabin. The vehicle telemetry automatically synchronizes with the Salford network:
                fast-charging bay #04 is reserved, and dining orders are pre-dispatched to the kitchen.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-300">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <Zap className="w-3.5 h-3.5" /> 150kW Bay Queued
                </span>
                <span className="flex items-center gap-1.5 text-orange-400">
                  <Utensils className="w-3.5 h-3.5" /> Malabar Meal Ready on Arrival
                </span>
              </div>
            </div>

            {/* Card 3: Approaching Exit 14 */}
            <div
              ref={card3Ref}
              className="col-start-1 row-start-1 glass-card rounded-3xl p-6 sm:p-8 border border-orange-500/30 shadow-2xl transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 font-mono text-xs font-semibold uppercase tracking-wider border border-orange-500/30">
                  03 • Exit Deceleration
                </span>
                <span className="text-xs text-slate-400">Approaching Exit 14</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Exit 14: Welcome to <span className="text-nex-gradient">Salford Oasis</span>
              </h3>
              <p className="mt-2 text-slate-300 text-sm sm:text-base leading-relaxed">
                Decelerating off the expressway onto the dedicated Salford slip road. The illuminated 3D architectural pylon welcomes travelers to a fully integrated 4-acre world-class wayside city.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                  ✓ Automated RFID FastTag Entry
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
                  ⚡ 32 DC Chargers Online
                </span>
              </div>
            </div>

            {/* Card 4: Arrival & Welcome to Salford */}
            <div
              ref={card4Ref}
              className="col-start-1 row-start-1 glass-card rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl transition-all bg-black/85"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-xs font-semibold uppercase tracking-wider border border-emerald-500/30">
                  04 • Destination Reached
                </span>
                <span className="text-xs font-mono text-orange-400">0.0 KM • PARKED</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Park • Charge • Dine • Rest • Recharge
              </h3>
              <p className="mt-2 text-slate-300 text-sm sm:text-base leading-relaxed">
                You have arrived at Salford Future Highway City. Step into luxury rest suites, savor traditional Kerala delicacies, or host executive boardroom conferences while your vehicle recharges in 20 minutes.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#amenities"
                  className="px-5 py-2.5 rounded-xl bg-nex-gradient text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-lg shadow-orange-500/30"
                >
                  Explore Campus Amenities
                </a>
                <a
                  href="#corridors"
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider border border-white/10 transition-all"
                >
                  View Network Map
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
