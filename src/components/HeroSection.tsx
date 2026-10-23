'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Pause, Volume2, VolumeX, ArrowDown, ChevronRight, Navigation, Zap, ShieldCheck } from 'lucide-react';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Title sequence refs
  const seq1Ref = useRef<HTMLDivElement>(null);
  const seq2Ref = useRef<HTMLDivElement>(null);
  const seq3Ref = useRef<HTMLDivElement>(null);

  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTimeCode, setCurrentTimeCode] = useState('00:00');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Timeline for Terminal Industries style pinned sequence
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            if (progress < 0.33) {
              setActiveStep(0);
            } else if (progress < 0.66) {
              setActiveStep(1);
            } else {
              setActiveStep(2);
            }
          },
        },
      });

      // Initial positions
      gsap.set(seq1Ref.current, { opacity: 1, y: 0, scale: 1 });
      gsap.set(seq2Ref.current, { opacity: 0, y: 50, scale: 0.98 });
      gsap.set(seq3Ref.current, { opacity: 0, y: 50, scale: 0.98 });

      // Sequence 1 -> Sequence 2
      tl.to(seq1Ref.current, { opacity: 0, y: -40, scale: 0.96, duration: 0.6, ease: 'power2.inOut' }, 0.5);
      tl.to(seq2Ref.current, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power2.out' }, 0.8);

      // Sequence 2 -> Sequence 3
      tl.to(seq2Ref.current, { opacity: 0, y: -40, scale: 0.96, duration: 0.6, ease: 'power2.inOut' }, 1.7);
      tl.to(seq3Ref.current, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power2.out' }, 2.0);

      // Video scale and perspective shift on scroll
      if (videoRef.current) {
        tl.to(videoRef.current, { scale: 1.08, duration: 3, ease: 'none' }, 0);
      }
    }, containerRef);

    // Timecode ticker
    const timer = setInterval(() => {
      if (videoRef.current) {
        const cur = videoRef.current.currentTime;
        const mins = String(Math.floor(cur / 60)).padStart(2, '0');
        const secs = String(Math.floor(cur % 60)).padStart(2, '0');
        setCurrentTimeCode(`${mins}:${secs}`);
      }
    }, 500);

    return () => {
      ctx.revert();
      clearInterval(timer);
    };
  }, []);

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
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-[320vh] bg-[#06070B] text-white"
    >
      {/* Pinned Sticky Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between select-none">
        
        {/* Layer 1: Background Full-Screen Cinematic Video & Fallback Drone Image */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <video
            ref={videoRef}
            src="/assets/presentation_video.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center brightness-[0.48] contrast-[1.15] will-change-transform"
          />
          
          {/* Vignettes & Ambient Overlays (Terminal Industries Aesthetic) */}
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#06070B]/50 to-[#06070B]/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06070B] via-transparent to-[#06070B]/80" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_60%,transparent_100%)]" />
        </div>

        {/* Technical HUD Top Layer (Corner Metadata) */}
        <div className="relative z-20 pt-24 sm:pt-28 px-6 sm:px-12 max-w-7xl mx-auto w-full flex items-center justify-between text-xs font-mono text-slate-400">
          {/* Top Left: Terminal Status */}
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="uppercase tracking-widest text-[11px] text-slate-300">
              [ SALFORD OS • NH 66 EXPRESSWAY CORRIDOR ]
            </span>
          </div>

          {/* Top Right: Geographic Coordinates & Elevation */}
          <div className="hidden md:flex items-center gap-4 text-[11px] text-slate-400">
            <span>LAT: 09°58&apos;12&quot;N</span>
            <span>•</span>
            <span>LON: 76°17&apos;44&quot;E</span>
            <span>•</span>
            <span className="text-orange-400">KERALA SPINE</span>
          </div>
        </div>

        {/* Center: The Terminal Industries Style Sequence Headlines */}
        <div className="relative z-20 px-6 sm:px-12 max-w-6xl mx-auto w-full flex-1 flex items-center justify-center">
          <div className="w-full grid grid-cols-1 grid-rows-1 text-center sm:text-left">
            
            {/* Sequence 1 */}
            <div
              ref={seq1Ref}
              className="col-start-1 row-start-1 flex flex-col justify-center items-center sm:items-start transition-all"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-orange-400 text-xs font-mono mb-6 backdrop-blur-md">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Salford Multi-State Cooperative Society Ltd • MSCS/CR/1691/2026</span>
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[1.05]">
                We have reinvented <br />
                the future of logistics <br />
                <span className="text-nex-gradient">through the highway city.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed">
                Kerala’s pioneering 4-acre world-class wayside mobility infrastructure on National Highway 66.
              </p>
            </div>

            {/* Sequence 2 */}
            <div
              ref={seq2Ref}
              className="col-start-1 row-start-1 flex flex-col justify-center items-center sm:items-start transition-all"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-6 backdrop-blur-md">
                <Zap className="w-3.5 h-3.5" />
                <span>AI-Powered Autonomous Wayside System</span>
              </div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[1.05]">
                Turn the space between <br />
                your gate and your dock... <br />
                <span className="text-nex-gradient">into high-speed flow.</span>
              </h2>
              <p className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed">
                350kW DC EV supercharging, automated RFID FastTag docking, and pre-ordered Malabar culinary hospitality.
              </p>
            </div>

            {/* Sequence 3 */}
            <div
              ref={seq3Ref}
              className="col-start-1 row-start-1 flex flex-col justify-center items-center sm:items-start transition-all"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono mb-6 backdrop-blur-md">
                <Navigation className="w-3.5 h-3.5" />
                <span>Zero-Wait Highway Transit</span>
              </div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[1.05]">
                Into one connected, <br />
                <span className="text-nex-gradient">automated highway oasis.</span>
              </h2>
              <p className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed">
                Soundproof executive boardrooms, luxury rest suites, and 24/7 highway trauma care spaced every 80 km.
              </p>
              
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#journey"
                  className="px-7 py-3.5 rounded-2xl bg-nex-gradient text-white text-xs font-extrabold uppercase tracking-wider shadow-xl shadow-orange-500/30 hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
                >
                  <span>Experience Highway Journey</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a
                  href="#amenities"
                  className="px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-extrabold uppercase tracking-wider backdrop-blur-md transition-all"
                >
                  Explore Campus Amenities
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Technical HUD Bottom Layer: Progress Ticker & Video Controls */}
        <div className="relative z-20 pb-8 sm:pb-12 px-6 sm:px-12 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/10 pt-6">
          
          {/* Sequence Step Indicators (Terminal Industries Style 01 / 02 / 03) */}
          <div className="flex items-center gap-8 font-mono text-xs">
            <div className={`flex items-center gap-2 transition-colors ${activeStep === 0 ? 'text-orange-400 font-bold' : 'text-slate-500'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              <span>01 / 03</span>
              <span className="hidden sm:inline text-slate-400 font-normal">REINVENTED</span>
            </div>

            <div className={`flex items-center gap-2 transition-colors ${activeStep === 1 ? 'text-orange-400 font-bold' : 'text-slate-500'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              <span>02 / 03</span>
              <span className="hidden sm:inline text-slate-400 font-normal">CONNECTED</span>
            </div>

            <div className={`flex items-center gap-2 transition-colors ${activeStep === 2 ? 'text-orange-400 font-bold' : 'text-slate-500'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              <span>03 / 03</span>
              <span className="hidden sm:inline text-slate-400 font-normal">AUTOMATED</span>
            </div>
          </div>

          {/* Video Playback & HUD Controls */}
          <div className="flex items-center gap-4">
            {/* Scroll prompter */}
            <div className="hidden md:flex items-center gap-2 text-xs font-mono text-slate-400">
              <span>SCROLL TO PROCEED</span>
              <ArrowDown className="w-3.5 h-3.5 text-orange-400 animate-bounce" />
            </div>

            <div className="h-4 w-px bg-white/15 hidden md:block" />

            {/* Video Controls Pill */}
            <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-black/60 border border-white/10 backdrop-blur-md text-xs font-mono text-slate-300">
              <button
                onClick={togglePlay}
                className="hover:text-orange-400 transition-colors"
                aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={toggleMute}
                className="hover:text-orange-400 transition-colors"
                aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>

              <span className="text-[11px] text-slate-400 font-mono">
                {currentTimeCode} • 1080P
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
