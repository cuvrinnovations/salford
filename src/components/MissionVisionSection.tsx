'use client';

import { useState, useEffect } from 'react';
import { Target, Compass, CheckCircle2 } from 'lucide-react';
import type { CMSMissionVisionData } from '@/lib/cms-store';

const INITIAL_MV: CMSMissionVisionData = {
  headingNumber: '02.',
  subtitle: 'Sovereign Purpose • Horizon 2035',
  intro: 'Salford operates at the intersection of heavy civil infrastructure and automated architectural manufacturing—driven by constitutional cooperative principles.',
  missionBadge: 'Statutory Mandate • MSCS ACT 2002',
  missionTitle: 'Our Mission',
  missionStatement: 'To engineer transformative sovereign-scale infrastructure by uniting ultra-fast 350kW highway city supergrids with precision robotic factory-built modular housing—democratizing access, eliminating travel fatigue, and nurturing an empowering 80% women engineering workforce.',
  missionPillars: [
    {
      title: 'Decarbonized Corridors',
      desc: 'Deploying standardized 4-acre 350kW EV supergrids along national highway corridors to eliminate transit fatigue and transport emissions.',
    },
    {
      title: 'Rapid Precision Living',
      desc: 'Delivering precision steel capsule homes within 30 to 60 days with zero on-site construction waste and maximum thermal efficiency.',
    },
    {
      title: 'Cooperative Wealth',
      desc: 'Operating transparently under the Ministry of Cooperation (MSCS Act 2002) to distribute economic dividend directly to citizen members.',
    },
  ],
  visionBadge: 'Horizon 2035 • National Scale',
  visionTitle: 'Our Vision',
  visionStatement: "To build a self-sustaining sovereign cooperative ecosystem connecting India's national highway arteries with clean power, rapid turn-key habitat, and broad-based democratic economic dividends by 2035.",
  visionMilestones: [
    {
      title: '50+ Highway Plazas',
      desc: "Interconnecting India's key transit arteries with standardized emergency medical vertiports, snooze pods, and supercharging hubs.",
    },
    {
      title: '25,000+ Modular Units',
      desc: 'Scaling industrial prefabrication to provide turn-key, climate-resilient, precision-engineered residential habitat across South Asia.',
    },
    {
      title: '80% Women Workforce',
      desc: 'Empowering 5,000+ certified women technicians and engineers in precision CNC cutting, robotic welding, and automated assembly by 2035.',
    },
  ],
};

export default function MissionVisionSection() {
  const [data, setData] = useState<CMSMissionVisionData>(INITIAL_MV);

  useEffect(() => {
    fetch('/api/content')
      .then((res) => res.json())
      .then((resData) => {
        if (resData.missionVision) {
          setData(resData.missionVision);
        }
      })
      .catch((err) => console.debug('Mission/Vision CMS fetch fallback:', err));
  }, []);

  return (
    <section id="vision" className="relative bg-black text-white pt-28 pb-20 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="section-heading">
            <span>{data.headingNumber || '02.'}</span> Mission &amp; Vision
          </h2>
          <h3 className="section-subtitle">
            {data.subtitle}
          </h3>
          <p className="font-raleway text-neutral-400 text-sm md:text-base max-w-2xl mx-auto mt-6 text-center leading-relaxed">
            {data.intro}
          </p>
        </div>

        <div className="the-line my-12" />

        {/* 2-Column Split: Mission & Vision Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 mt-12">
          {/* Column 1: Our Mission */}
          <div className="group border border-white/10 bg-[#121212] p-8 md:p-12 hover:border-[#ff264a]/50 transition-all duration-500 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Target size={28} className="text-[#ff264a]" />
                <span className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold">
                  {data.missionBadge}
                </span>
              </div>

              <h3 className="font-montserrat text-2xl md:text-3xl font-black text-white uppercase tracking-tight mb-4">
                {data.missionTitle}
              </h3>

              <p className="font-raleway text-neutral-300 text-sm md:text-base leading-relaxed mb-8">
                {data.missionStatement}
              </p>

              {/* Mission Pillars */}
              <div className="space-y-4 border-t border-white/10 pt-6">
                {data.missionPillars.map((pillar, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 size={18} className="text-[#ff264a] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-montserrat text-xs font-bold uppercase tracking-wider text-white mb-1">
                        {pillar.title}
                      </h4>
                      <p className="font-raleway text-xs text-neutral-400 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="the-button-wrapper mt-10 text-center">
              <a href="#services" className="the-button">
                <span>Explore Divisions</span>
              </a>
            </div>
          </div>

          {/* Column 2: Our Vision */}
          <div className="group border border-white/10 bg-[#121212] p-8 md:p-12 hover:border-[#ff264a]/50 transition-all duration-500 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Compass size={28} className="text-[#ff264a]" />
                <span className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold">
                  {data.visionBadge}
                </span>
              </div>

              <h3 className="font-montserrat text-2xl md:text-3xl font-black text-white uppercase tracking-tight mb-4">
                {data.visionTitle}
              </h3>

              <p className="font-raleway text-neutral-300 text-sm md:text-base leading-relaxed mb-8">
                {data.visionStatement}
              </p>

              {/* Vision Milestones */}
              <div className="space-y-4 border-t border-white/10 pt-6">
                {data.visionMilestones.map((milestone, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 size={18} className="text-[#ff264a] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-montserrat text-xs font-bold uppercase tracking-wider text-white mb-1">
                        {milestone.title}
                      </h4>
                      <p className="font-raleway text-xs text-neutral-400 leading-relaxed">
                        {milestone.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="the-button-wrapper mt-10 text-center">
              <a href="#impact" className="the-button">
                <span>Social Impact</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
