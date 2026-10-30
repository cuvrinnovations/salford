'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, CheckCircle2, ShieldCheck, Mail, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  badge: string;
  department: string;
  image: string;
  bio: string;
  philosophy?: string;
  motto?: string;
  credentials: string[];
}

export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isSlideOpen, setIsSlideOpen] = useState(false);

  const team: TeamMember[] = [
    {
      id: '01',
      name: 'Sushanthlal Krishnan',
      role: 'Chairman',
      badge: 'Chairman',
      department: 'Salford Multi-State Cooperative Society Limited',
      image: '/assets/team_founder_bw.jpg',
      bio: 'Cooperative leader and consumer rights advocate committed to creating sustainable economic and social impact through accountable governance, cooperative housing, and community enterprise.',
      philosophy: 'Trust • Transparency • Transformation',
      motto: 'Building Together. Growing Together. Serving the Nation.',
      credentials: [
        'Chairman – Salford Multi-State Housing & Construction Cooperative Society Ltd',
        'Founder & Managing Director – Star City Advertisers Private Limited, Kannur',
        'District Secretary – Akhil Bharatiya Grahak Panchayat (ABGP), Kannur District, Kerala',
        'Consumer Rights Advocacy – Promoting consumer awareness & ethical commerce',
        'Transparent Administration – Accountable governance & efficient collective resources',
        'Member-Oriented Housing – Strategic direction for responsible construction development',
      ],
    },
    {
      id: '02',
      name: 'Dr. K U Shaji Sharma',
      role: 'Director & National Business Development Officer',
      badge: 'Director & NBDO',
      department: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
      image: '/assets/team_shaji_sharma.jpg',
      bio: 'Accomplished leader in corporate compliance, business motivation, and social enterprise, directing national business development, regulatory compliance, and institutional growth.',
      philosophy: 'Compliance • Leadership • Social Enterprise',
      motto: 'Empowering Enterprise. Sustaining Community Growth.',
      credentials: [
        'Director & National BDO – Salford Multi-State Housing and Construction Cooperative Society Ltd',
        'General Secretary – All India Nidhi Federation (National Regulatory Advocacy & Liaison)',
        'Board Director & Compliance Manager – Suvarnakumbh Nidhi Limited',
        'Director – Elanad Sreekrishna Seva Foundation (Community Welfare & Social Service)',
        'Ph.D. in Yoga – Academic doctorate, yoga research scholar & motivational mentor',
        'Author & Scholar – Authored "The Four Vedas", "Nidhi Operational Blueprint" & "Laghu Pooja Paddhathi"',
      ],
    },
    {
      id: '03',
      name: 'Ajayakumar Meenoth',
      role: 'Chief Executive Officer',
      badge: 'CEO',
      department: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
      image: '/assets/team_ajayakumar_meenoth.jpg',
      bio: 'Retired senior government official and former District Planning Officer, leading executive administration, regional development, and strategic infrastructure planning.',
      philosophy: 'Public Administration • Strategic Planning • Governance',
      motto: 'Structured Planning. Transparent Execution. Sustainable Development.',
      credentials: [
        'Chief Executive Officer – Salford Multi-State Housing and Construction Cooperative Society Ltd',
        'Former District Planning Officer (DPO) – Government of Kerala (Kasaragod District)',
        'Regional Infrastructure Planning – Overseeing public fund allocations & development projects',
        'Public Ombudsman & Committee Member – Various government and statutory administrative bodies',
        'Academic & Institutional Governance – Leadership associations with Kannur University',
        'Public Administration & Policy – Transparent governance and cooperative project delivery',
      ],
    },
    /*
    {
      id: '04',
      name: 'Dr. Priyamvada Kurup',
      role: 'Director of Workforce & Skilling',
      badge: '80% Women Workforce',
      department: 'Human Capital & Social Impact Mission',
      image: '/assets/team_impact_bw.jpg',
      bio: 'Champions Salford’s flagship gender inclusion initiative, placing certified women technicians at the forefront of automated manufacturing.',
      philosophy: 'Empowerment Through Skill • Equal Opportunity',
      motto: 'Transforming Lives. Building Equity. 5,000 Green Jobs by 2035.',
      credentials: [
        'Ph.D. in Industrial Sociology & Technical Skilling',
        'Workforce Scale Director – Empowering 5,000+ women technicians by 2035',
        'Curriculum Director – Certified robotic welding & modular QA for women',
        'Pioneer of Gender-Equal Manufacturing Compensation Standards',
        'Factory Floor Inclusion – Women leading CNC cutting, assembly & QC',
        'Constitutional Cooperative Governance – Direct citizen dividend under MSCS Act',
      ],
    },
    */
  ];

  // Set default member for slide panel so transitions are seamless
  const activeMember = selectedMember || team[0];

  const handleOpenProfile = (member: TeamMember) => {
    setSelectedMember(member);
    setIsSlideOpen(true);
  };

  const handleCloseProfile = () => {
    setIsSlideOpen(false);
  };

  const handleNextMember = () => {
    const currentIndex = team.findIndex((m) => m.id === activeMember.id);
    const nextIndex = (currentIndex + 1) % team.length;
    setSelectedMember(team[nextIndex]);
  };

  const handlePrevMember = () => {
    const currentIndex = team.findIndex((m) => m.id === activeMember.id);
    const prevIndex = (currentIndex - 1 + team.length) % team.length;
    setSelectedMember(team[prevIndex]);
  };

  // Close slide panel on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSlideOpen) {
        setIsSlideOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSlideOpen]);

  return (
    <section id="team" className="relative bg-black text-white pt-24 pb-24 border-t border-white/10 overflow-hidden">
      {/* Section Heading - Permanently Visible */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 mb-12 text-center">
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

      {/* Profiles Interactive Container (Grid Cards + Slide-In Executive Profile Drawer) */}
      <div id="team-profiles-container" className="relative overflow-hidden w-full min-h-[720px]">
        {/* Team Cards Grid (Matching Exact Previous Card Size and Blackex Editorial Style) */}
        <div className={`max-w-7xl mx-auto px-6 md:px-12 flex justify-center transition-opacity duration-300 ${
          isSlideOpen ? 'opacity-0 lg:opacity-100' : 'opacity-100'
        }`}>
          <div className={`w-full ${
            team.length === 1 
              ? 'max-w-[280px] sm:max-w-xs' 
              : team.length === 3
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl'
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
                  <h5 className="font-montserrat text-xs uppercase tracking-wider text-neutral-400 mb-3 min-h-[2.75rem] flex items-center justify-center text-center leading-snug">
                    {member.role}
                  </h5>

                  {/* Hairline Divider */}
                  <div className="w-12 h-[1px] bg-white/20 mx-auto mb-4" />

                  {/* Bio Snippet */}
                  <p className="font-raleway text-neutral-400 text-xs leading-relaxed mb-6 flex-grow">
                    {member.bio}
                  </p>

                  {/* Action Button */}
                  <div className="the-button-wrapper mt-auto pt-2 cursor-pointer">
                    <button
                      onClick={() => handleOpenProfile(member)}
                      className="the-button cursor-pointer"
                    >
                      <span>View Profile</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slide-In Executive Profile Panel (Slides from Right covering ONLY the Profile Cards Area) */}
        <div
          className={`absolute inset-0 z-30 bg-[#0c0c0c] border-y border-white/10 transition-transform duration-500 ease-in-out flex flex-col overflow-y-auto overscroll-contain custom-drawer-scroll ${
            isSlideOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'
          }`}
          style={{ touchAction: 'pan-y' }}
          aria-hidden={!isSlideOpen}
        >
          {/* Top Control Bar */}
          <div className="sticky top-0 z-20 bg-black/95 backdrop-blur-md border-b border-white/10 px-6 md:px-12 py-3 flex items-center justify-between">
            <button
              onClick={handleCloseProfile}
              className="flex items-center space-x-2 text-xs font-montserrat uppercase tracking-[0.2em] text-neutral-300 hover:text-[#ff264a] transition-colors group cursor-pointer"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span>Back to All Leaders</span>
            </button>

            {/* Center Department Tag */}
            <div className="hidden sm:flex items-center space-x-2 text-[10px] font-montserrat uppercase tracking-[0.25em] text-[#ff264a] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff264a] inline-block" />
              <span>Executive Governance Profile</span>
            </div>

            {/* Right Navigation & Close */}
            <div className="flex items-center space-x-3">
              <div className="hidden md:flex items-center space-x-1 border-r border-white/10 pr-3">
                <button
                  onClick={handlePrevMember}
                  className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors rounded cursor-pointer"
                  title="Previous Profile"
                  aria-label="Previous Profile"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={handleNextMember}
                  className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors rounded cursor-pointer"
                  title="Next Profile"
                  aria-label="Next Profile"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <button
                onClick={handleCloseProfile}
                className="flex items-center space-x-1.5 text-xs font-montserrat uppercase tracking-wider text-neutral-400 hover:text-white p-2 rounded hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close profile panel"
              >
                <X size={20} />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>
          </div>

          {/* Profile Content Body - flex-1 without justify-center guarantees full top-to-bottom scroll */}
          <div className="max-w-6xl mx-auto px-6 md:px-12 py-6 w-full flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: Portrait & Governance Badge */}
              <div className="lg:col-span-4 xl:col-span-4 flex flex-col items-center">
                <div className="relative w-full max-w-[260px] sm:max-w-[280px] aspect-[3/4] overflow-hidden border border-white/20 bg-neutral-900 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                  <Image
                    src={activeMember.image}
                    alt={activeMember.name}
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>

                {/* Secretariat Metadata Strip */}
                <div className="w-full max-w-[260px] sm:max-w-[280px] mt-3 p-2.5 bg-white/[0.03] border border-white/10 flex items-center justify-between text-[11px] font-montserrat text-neutral-400">
                  <div className="flex items-center space-x-1.5">
                    <ShieldCheck size={14} className="text-[#ff264a]" />
                    <span>Governing Board</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Mail size={14} className="text-[#ff264a]" />
                    <span>corporate@salford.org</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Title, Philosophy, Bio, and Pointed Credentials */}
              <div className="lg:col-span-8 xl:col-span-8 flex flex-col text-left">
                <div className="font-montserrat text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#ff264a] font-bold mb-1.5">
                  [ {activeMember.badge} &bull; {activeMember.department} ]
                </div>

                <h3 className="font-montserrat text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-tight mb-1.5">
                  {activeMember.name}
                </h3>

                <h4 className="font-montserrat text-xs sm:text-sm font-bold uppercase tracking-widest text-neutral-300 mb-3">
                  {activeMember.role}
                </h4>

                <div className="w-16 h-[2px] bg-[#ff264a] mb-3.5" />

                {/* Philosophy & Motto Banner */}
                {activeMember.philosophy && (
                  <div className="mb-3.5 p-3 bg-white/[0.03] border-l-2 border-[#ff264a] font-montserrat">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#ff264a] font-bold">
                        Philosophy:
                      </span>
                      <span className="text-white text-xs font-semibold tracking-wide">
                        {activeMember.philosophy}
                      </span>
                      {activeMember.motto && (
                        <span className="text-neutral-400 text-xs italic font-raleway hidden sm:inline">
                          &bull; &ldquo;{activeMember.motto}&rdquo;
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Concise Executive Summary */}
                <p className="font-raleway text-neutral-300 text-xs sm:text-sm leading-relaxed mb-4">
                  {activeMember.bio}
                </p>

                {/* Pointed Leadership & Credentials Grid (Using Exact Same Bullet Design) */}
                <div className="border-t border-white/10 pt-3.5 mb-5">
                  <h5 className="font-montserrat text-[11px] uppercase tracking-[0.2em] text-[#ff264a] font-bold mb-3">
                    Professional Leadership &amp; Institutional Credentials
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeMember.credentials.map((cred, i) => (
                      <div
                        key={i}
                        className="flex items-start space-x-2.5 p-2.5 bg-white/[0.02] border border-white/10 text-xs text-neutral-200 font-raleway hover:border-[#ff264a]/30 transition-colors"
                      >
                        <CheckCircle2 size={16} className="text-[#ff264a] flex-shrink-0 mt-0.5" />
                        <span className="leading-snug">{cred}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    onClick={handleCloseProfile}
                    className="the-button text-xs py-2.5 px-5 cursor-pointer"
                  >
                    <span>← Return to All Leaders</span>
                  </button>
                  <button
                    onClick={handleNextMember}
                    className="px-5 py-2.5 border border-white/20 text-white font-montserrat text-xs uppercase tracking-widest hover:border-[#ff264a] hover:text-[#ff264a] transition-colors cursor-pointer"
                  >
                    Next Profile →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  </section>
);
}
