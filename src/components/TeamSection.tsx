'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, CheckCircle2, ShieldCheck, Mail } from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  badge: string;
  department: string;
  image: string;
  bio: string;
  credentials: string[];
}

export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const team: TeamMember[] = [
    {
      id: '01',
      name: 'Sushanthlal Krishnan',
      role: 'Founder & Chairman',
      badge: 'Founder & CEO',
      department: 'Apex Board & Central Cooperative Secretariat',
      image: '/assets/team_founder_bw.jpg',
      bio: 'Founder and Chairman of Salford Multi-State Housing and Construction Cooperative Society Limited. Directs Salford’s sovereign multi-state roadmap under the MSCS Act 2002, championing the 4-acre Highway City plazas along Kerala’s NH-66 spine and automated robotic modular housing.',
      credentials: [
        'Founder & Chairman, Salford Multi-State Cooperative Society Limited',
        'Chief Architect of NH-66 Greenfield Corridor & 350kW Supergrid Vision',
        'Pioneer of Zero-Waste Robotic Modular Housing & Women Skilling Ecosystem',
      ],
    },
    {
      id: '02',
      name: 'Er. Thomas Varghese',
      role: 'Chief Infrastructure Officer',
      badge: 'Highway Supergrids',
      department: 'Salford Highway City Division',
      image: '/assets/team_thomas_varghese.jpg',
      bio: 'Directs the engineering and turnkey delivery of standardized 4-acre highway wayside plazas along Kerala’s 592 km National Highway 66 spine. Oversees heavy 350kW DC fast-charging grids and DGCA-compliant emergency vertiports.',
      credentials: [
        'Former NHAI Senior Highway Corridor Engineer',
        '350kW High-Voltage Liquid-Cooled EV Grid Design',
        'Architect of NexMile RFID Autonomous Transit Ingress',
      ],
    },
    {
      id: '03',
      name: 'Ar. Siddharth Nair',
      role: 'Chief Architect & Head of Design',
      badge: 'Modular Architecture',
      department: 'Salford Smart Modular Homes Division',
      image: '/assets/team_siddharth_nair_v2.jpg',
      bio: 'Pioneers Salford’s robotic off-site prefabrication of precision galvanized steel capsule pods. Guarantees 30 to 60-day rapid delivery, zero on-site construction waste, and bioclimatic insulation tailored for tropical coastal climates.',
      credentials: [
        'Master of Architecture (AA London) • Prefabricated Systems',
        'Patented Steel Capsule Bioclimatic Modular Envelope',
        'BIM & Robotic CNC Automation Integration Lead',
      ],
    },
    {
      id: '04',
      name: 'Dr. Priyamvada Kurup',
      role: 'Director of Workforce & Skilling',
      badge: '80% Women Workforce',
      department: 'Human Capital & Social Impact Mission',
      image: '/assets/team_impact_bw.jpg',
      bio: 'Champions Salford’s flagship gender inclusion initiative, placing certified women technicians at the forefront of automated manufacturing, robotic welding, and structural quality assurance to create 5,000 green jobs by 2035.',
      credentials: [
        'Ph.D. in Industrial Sociology & Technical Skilling',
        'Curriculum Lead: Certified Robotic Welding & Modular QA for Women',
        'Pioneer of Gender-Equal Manufacturing Compensation Standards',
      ],
    },
  ];

  return (
    <section id="team" className="relative bg-black text-white pt-28 pb-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 md:px-12 mb-16 text-center">
        {/* Section Heading */}
        <h2 className="section-heading">
          <span>06.</span> Know Our Team
        </h2>
        <h3 className="section-subtitle">
          Board of Directors &bull; Executive Leadership
        </h3>
        <p className="font-raleway text-neutral-400 text-sm md:text-base max-w-2xl mx-auto mt-6 text-center leading-relaxed">
          Salford Multi-State Housing and Construction Cooperative Society Limited unites sovereign cooperative governance, heavy civil infrastructure, and robotic architectural prefabrication.
        </p>

        <div className="the-line my-12" />
      </div>

      {/* Team Cards Grid (Matching Exact Previous Card Size and Blackex Editorial Style) */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-center">
        <div className={`w-full ${
          team.length === 1 
            ? 'max-w-[280px] sm:max-w-xs' 
            : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'
        }`}>
          {team.map((member) => (
            <div
              key={member.id}
              className="group border border-white/10 bg-[#121212] flex flex-col hover:border-[#ff264a]/60 transition-all duration-500 overflow-hidden"
            >
              {/* Portrait Image Container - Symmetrical 3:4 Aspect Ratio */}
              <div className="relative w-full aspect-[3/4] overflow-hidden bg-neutral-900">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
              </div>

              {/* Content Block */}
              <div className="p-6 flex flex-col flex-grow text-center bg-[#121212]">
                {/* Department / Badge */}
                <div className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-[#ff264a] font-bold mb-2">
                  {member.badge}
                </div>

                {/* Member Name */}
                <h4 className="font-montserrat text-lg font-black text-white uppercase tracking-tight mb-1">
                  {member.name}
                </h4>

                {/* Role */}
                <h5 className="font-montserrat text-xs uppercase tracking-wider text-neutral-400 mb-3 min-h-[2.25rem] flex items-center justify-center">
                  {member.role}
                </h5>

                {/* Hairline Divider */}
                <div className="w-12 h-[1px] bg-white/20 mx-auto mb-4" />

                {/* Bio Snippet */}
                <p className="font-raleway text-neutral-400 text-xs leading-relaxed mb-6 flex-grow">
                  {member.bio}
                </p>

                {/* Action Button */}
                <div className="the-button-wrapper mt-auto pt-2">
                  <button
                    onClick={() => setSelectedMember(member)}
                    className="the-button"
                  >
                    <span>View Profile</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Member Profile Lightbox Modal */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#121212] border border-[#ff264a]/50 p-6 md:p-10 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 text-white hover:text-[#ff264a] p-2 transition-colors"
              aria-label="Close modal"
            >
              <X size={26} />
            </button>

            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start mb-8">
              <div className="relative w-48 aspect-[3/4] flex-shrink-0 overflow-hidden bg-black border border-white/10">
                <Image
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  fill
                  className="object-cover object-top"
                />
              </div>

              <div className="text-center md:text-left flex-grow">
                <span className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold block mb-1">
                  {selectedMember.badge} &bull; {selectedMember.department}
                </span>
                <h3 className="font-montserrat text-2xl md:text-3xl font-black uppercase text-white tracking-tight mb-1">
                  {selectedMember.name}
                </h3>
                <p className="font-raleway text-sm font-semibold uppercase tracking-wider text-neutral-300 mb-4">
                  {selectedMember.role}
                </p>
                <p className="font-raleway text-neutral-300 text-sm leading-relaxed mb-4">
                  {selectedMember.bio}
                </p>

                <div className="flex items-center justify-center md:justify-start space-x-4 pt-2 text-neutral-400 text-xs font-montserrat">
                  <div className="flex items-center space-x-1.5">
                    <ShieldCheck size={14} className="text-[#ff264a]" />
                    <span>Salford Governing Board</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Mail size={14} className="text-[#ff264a]" />
                    <span>corporate@salford.org</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Credentials & Governance Highlights */}
            <div className="border-t border-white/10 pt-6">
              <h4 className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold mb-4 text-center md:text-left">
                Institutional Mandate &amp; Governance Credentials
              </h4>
              <div className="space-y-2.5">
                {selectedMember.credentials.map((cred, i) => (
                  <div
                    key={i}
                    className="flex items-center space-x-3 p-3 bg-neutral-900/60 border border-white/5 text-xs text-neutral-200 font-raleway"
                  >
                    <CheckCircle2 size={16} className="text-[#ff264a] flex-shrink-0" />
                    <span>{cred}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Close Button */}
            <div className="the-button-wrapper mt-8 text-center">
              <button
                onClick={() => setSelectedMember(null)}
                className="the-button"
              >
                <span>Close Window</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
