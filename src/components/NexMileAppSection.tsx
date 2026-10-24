'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Play, Pause, Volume2, VolumeX, Smartphone, Zap, Utensils, Shield, Sparkles, Download, CheckCircle2 } from 'lucide-react';

const appFeatures = [
  {
    id: 'charger-booking',
    title: 'EV Bay Reservation',
    description: 'Reserve high-speed 150kW–350kW DC bays up to 45 minutes ahead. Zero wait time on arrival.',
    icon: Zap,
    tag: 'Instant Slot Guarantee',
  },
  {
    id: 'food-preorder',
    title: 'Pre-Order Highway Meals',
    description: 'Select traditional Malabar delicacies or QSR combos while on the road. Steaming hot upon arrival.',
    icon: Utensils,
    tag: 'Zero Dine-In Delay',
  },
  {
    id: 'work-rest',
    title: 'Boardrooms & Snooze Pods',
    description: 'Book soundproof conference pods and private luxury rest suites by the hour via contactless unlock.',
    icon: Smartphone,
    tag: 'One-Tap RFID Access',
  },
  {
    id: 'sos-support',
    title: '24/7 Corridor SOS Assist',
    description: 'Emergency highway tow assistance, flat-bed EV recovery, and immediate medical trauma dispatch.',
    icon: Shield,
    tag: '5-Minute Rapid Response',
  },
];

export default function NexMileAppSection() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section id="app" className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#06070B] overflow-hidden">
      
      {/* Background Solar Flares */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[350px] sm:w-[700px] h-[350px] sm:h-[700px] bg-gradient-to-r from-orange-500/15 to-red-600/10 rounded-full blur-[100px] sm:blur-[180px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-mono text-[11px] sm:text-xs uppercase tracking-wider mb-3 sm:mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Digital Highway Ecosystem</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight break-words">
            Meet <span className="text-nex-gradient">NexMile</span>: The Highway Super-App
          </h2>
          <p className="mt-3 sm:mt-4 text-slate-400 text-xs sm:text-base leading-relaxed">
            Your personal copilot for National Highway 66. Effortlessly orchestrate EV charging, dining pre-orders, conference pod unlocks, and highway roadside assistance from a single, unified interface.
          </p>
        </div>

        {/* 2-Column: Video Player on Left, Feature Breakdown on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          
          {/* Left Column: Device Mockup with Video */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-2xl rounded-3xl p-3 bg-gradient-to-b from-white/15 via-white/5 to-white/0 border border-white/20 shadow-2xl backdrop-blur-2xl">
              
              {/* Screen Bezel */}
              <div className="relative rounded-2xl overflow-hidden bg-black aspect-[16/9] shadow-inner border border-white/10 group">
                <video
                  ref={videoRef}
                  src="/assets/presentation_video.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />

                {/* Video Controls Overlay */}
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between p-2 sm:p-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 opacity-90 transition-opacity">
                  <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
                    <button
                      onClick={togglePlay}
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-orange-500 text-black flex items-center justify-center hover:scale-105 transition-transform shrink-0"
                      aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5 fill-black" /> : <Play className="w-3.5 h-3.5 fill-black ml-0.5" />}
                    </button>
                    <span className="text-[10px] sm:text-xs font-mono text-slate-200 truncate">
                      NexMile UI Walkthrough • 1080p
                    </span>
                  </div>

                  <button
                    onClick={toggleMute}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 ml-2"
                    aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

            </div>

            {/* App Store Buttons */}
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
              <button className="flex items-center justify-center gap-3 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white transition-all shadow-lg">
                <Smartphone className="w-5 h-5 text-orange-400 shrink-0" />
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 uppercase font-mono">Download on</p>
                  <p className="text-sm font-bold leading-none">Apple App Store</p>
                </div>
              </button>

              <button className="flex items-center justify-center gap-3 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white transition-all shadow-lg">
                <Download className="w-5 h-5 text-orange-400 shrink-0" />
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 uppercase font-mono">Get it on</p>
                  <p className="text-sm font-bold leading-none">Google Play</p>
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: Key Feature Highlights */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {appFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.id}
                  className="p-5 rounded-2xl glass-card border border-white/10 hover:border-orange-500/40 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/40 text-orange-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors">
                          {feat.title}
                        </h4>
                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                          {feat.tag}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Quick Stat Pill */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-500/15 via-red-500/10 to-transparent border border-orange-500/30 flex items-center gap-3 text-xs text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                Integrated with <strong>FastTag RFID</strong> for zero-stop automatic barrier access and consolidated travel billing.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
