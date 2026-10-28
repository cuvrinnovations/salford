'use client';

import { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Smartphone, Zap, Utensils, Shield, Download, CheckCircle2 } from 'lucide-react';

const appFeatures = [
  {
    id: 'charger-booking',
    title: 'EV Bay Reservation',
    description: 'Reserve high-speed 350kW DC bays up to 45 minutes ahead. Zero waiting on arrival.',
    icon: Zap,
    tag: 'Guaranteed Slot',
  },
  {
    id: 'food-preorder',
    title: 'Pre-Order Highway Meals',
    description: 'Select Malabar heritage dishes or quick combos on the road. Hot and ready when you park.',
    icon: Utensils,
    tag: 'Zero Wait Dine-In',
  },
  {
    id: 'work-rest',
    title: 'Boardrooms & Snooze Pods',
    description: 'Unlock soundproof conference rooms and luxury rest suites by the hour via contactless RFID.',
    icon: Smartphone,
    tag: 'One-Tap Access',
  },
  {
    id: 'sos-support',
    title: '24/7 Corridor Emergency Assist',
    description: 'Immediate highway tow support, EV battery recovery, and trauma medical dispatch.',
    icon: Shield,
    tag: 'Rapid Response',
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
    <section id="app" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-[#1F1F1F] select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest block mb-3">
            [ UNIFIED HIGHWAY APP ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            NexMile: Your Highway Copilot.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed">
            Reserve chargers, order meals, unlock executive pods, and clear FastTag barrier gates from a single mobile interface.
          </p>
        </div>

        {/* 2-Column: Video Player on Left, Feature Cards on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          
          {/* Left Column: Device Mockup */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-2xl rounded-3xl p-2.5 sm:p-3 bg-[#0A0A0A] border border-[#222222] shadow-2xl">
              
              <div className="relative rounded-2xl overflow-hidden bg-black aspect-[16/9] border border-[#1F1F1F]">
                <video
                  ref={videoRef}
                  src="/assets/presentation_video.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />

                {/* Video Controls Bar */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between p-2 rounded-xl bg-black/80 backdrop-blur-md border border-[#2A2A2A]">
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={togglePlay}
                      className="w-7 h-7 rounded-lg bg-white text-black flex items-center justify-center hover:bg-neutral-200 transition-colors"
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5 fill-black" /> : <Play className="w-3.5 h-3.5 fill-black ml-0.5" />}
                    </button>
                    <span className="text-[10px] font-mono text-neutral-300">
                      NexMile UI Walkthrough • 1080p
                    </span>
                  </div>

                  <button
                    onClick={toggleMute}
                    className="w-7 h-7 rounded-lg bg-[#181818] hover:bg-[#252525] text-white flex items-center justify-center transition-colors"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

            </div>

            {/* App Store CTA Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
              <button className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#111111] hover:bg-[#1A1A1A] border border-[#2A2A2A] text-white transition-colors">
                <Smartphone className="w-4 h-4 text-white shrink-0" />
                <div className="text-left font-mono">
                  <p className="text-[9px] text-neutral-400 uppercase">Download on</p>
                  <p className="text-xs font-bold leading-none">Apple App Store</p>
                </div>
              </button>

              <button className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#111111] hover:bg-[#1A1A1A] border border-[#2A2A2A] text-white transition-colors">
                <Download className="w-4 h-4 text-white shrink-0" />
                <div className="text-left font-mono">
                  <p className="text-[9px] text-neutral-400 uppercase">Get it on</p>
                  <p className="text-xs font-bold leading-none">Google Play</p>
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: Key Features */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {appFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.id}
                  className="p-5 rounded-2xl bg-[#0A0A0A] border border-[#222222] hover:border-[#333333] transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#161616] border border-[#262626] flex items-center justify-center">
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-base font-bold text-white uppercase tracking-tight">
                        {feat.title}
                      </h3>
                    </div>

                    <span className="text-[10px] font-mono text-neutral-400 px-2 py-0.5 rounded-full bg-[#141414] border border-[#222222] uppercase">
                      {feat.tag}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-400 leading-relaxed pl-10">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
