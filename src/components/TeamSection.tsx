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
  fullBio?: string[];
  philosophy?: string;
  motto?: string;
  priorities?: string[];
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
      badge: 'Entrepreneur & Chairman',
      department: 'Salford Multi-State Cooperative Society Limited',
      image: '/assets/team_founder_bw.jpg',
      bio: 'Entrepreneur, cooperative leader, and consumer rights advocate leading member-oriented housing, construction, and sustainable community development initiatives.',
      philosophy: 'Trust • Transparency • Transformation',
      motto: 'Building Together. Growing Together. Serving the Nation.',
      fullBio: [
        'Sushanthlal Krishnan is an entrepreneur, cooperative leader, consumer rights advocate, and community-focused professional committed to creating sustainable economic and social impact. Through business leadership, accountable governance, cooperative development, and public engagement, he advances initiatives that balance organisational growth with community needs.',
        'As Chairman of Salford Multi-State Housing and Construction Cooperative Society Limited, he provides strategic direction for housing, construction, and member-oriented development initiatives—championing transparent administration, effective member participation, professional project planning, and responsible real-estate and construction development.',
        'As District Secretary of Akhil Bharatiya Grahak Panchayat (ABGP), Kannur District, Kerala, he supports consumer-awareness programmes, public information campaigns, rights-based initiatives, and community outreach, promoting informed consumer decision-making and responsible market conduct.',
        'As Founder and Managing Director of Star City Advertisers Private Limited, Kannur, he leads strategic advertising, branding, marketing, consultancy, and promotional communications, combining structured planning with disciplined execution to support business growth and strengthen organisational positioning.',
        'Sushanthlal Krishnan is committed to connecting entrepreneurship, cooperative enterprise, consumer welfare, and social responsibility through practical, inclusive, and well-governed initiatives—building institutional trust, expanding community participation, and delivering tangible economic and social benefits.',
      ],
      credentials: [
        'Chairman, Salford Multi-State Housing and Construction Cooperative Society Limited',
        'Founder & Managing Director, Star City Advertisers Private Limited, Kannur',
        'District Secretary, Akhil Bharatiya Grahak Panchayat (ABGP), Kannur District, Kerala',
        'Advocate for Transparent Administration, Responsible Enterprise & Informed Consumer Rights',
      ],
      priorities: [
        'Transparent administration and accountable decision-making',
        'Effective member participation and service delivery',
        'Professional project planning and management',
        'Responsible real-estate and construction development',
        'Efficient use of collective resources to advance member interests',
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

  // Set default member for slide panel so transitions are seamless
  const activeMember = selectedMember || team[0];

  const handleOpenProfile = (member: TeamMember) => {
    setSelectedMember(member);
    setIsSlideOpen(true);
    const teamEl = document.getElementById('team');
    if (teamEl) {
      teamEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
                      onClick={() => handleOpenProfile(member)}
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

        {/* Slide-In Executive Profile Panel (Slides from Right covering ONLY the Profile Cards Area) */}
        <div
          className={`absolute inset-0 z-30 bg-[#0c0c0c] border-y border-white/10 transition-transform duration-500 ease-in-out flex flex-col overflow-y-auto ${
            isSlideOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'
          }`}
          aria-hidden={!isSlideOpen}
        >
          {/* Top Control Bar */}
          <div className="sticky top-0 z-20 bg-black/95 backdrop-blur-md border-b border-white/10 px-6 md:px-12 py-3.5 flex items-center justify-between">
            <button
              onClick={handleCloseProfile}
              className="flex items-center space-x-2 text-xs font-montserrat uppercase tracking-[0.2em] text-neutral-300 hover:text-[#ff264a] transition-colors group"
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
                  className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors rounded"
                  title="Previous Profile"
                  aria-label="Previous Profile"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={handleNextMember}
                  className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors rounded"
                  title="Next Profile"
                  aria-label="Next Profile"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <button
                onClick={handleCloseProfile}
                className="flex items-center space-x-1.5 text-xs font-montserrat uppercase tracking-wider text-neutral-400 hover:text-white p-2 rounded hover:bg-white/10 transition-colors"
                aria-label="Close profile panel"
              >
                <X size={20} />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>
          </div>

        {/* Profile Content Body */}
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-10 w-full flex-grow flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Portrait & Governance Badge */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm aspect-[3/4] overflow-hidden border border-white/20 bg-neutral-900 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                <Image
                  src={activeMember.image}
                  alt={activeMember.name}
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>

              {/* Secretariat Metadata Strip */}
              <div className="w-full max-w-sm mt-4 p-3 bg-white/[0.03] border border-white/10 flex items-center justify-between text-[11px] font-montserrat text-neutral-400">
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

            {/* Right Column: Title, Mandate, Bio, and Credentials */}
            <div className="lg:col-span-7 flex flex-col text-left">
              <div className="font-montserrat text-xs uppercase tracking-[0.25em] text-[#ff264a] font-bold mb-2">
                [ {activeMember.badge} &bull; {activeMember.department} ]
              </div>

              <h3 className="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight mb-2">
                {activeMember.name}
              </h3>

              <h4 className="font-montserrat text-sm sm:text-base font-bold uppercase tracking-widest text-neutral-300 mb-6">
                {activeMember.role}
              </h4>

              <div className="w-20 h-[2px] bg-[#ff264a] mb-6" />

              {/* Leadership Philosophy & Motto Banner */}
              {activeMember.philosophy && (
                <div className="mb-6 p-4 sm:p-5 bg-white/[0.03] border-l-2 border-[#ff264a] font-montserrat">
                  <div className="text-[10px] uppercase tracking-[0.25em] text-[#ff264a] font-bold mb-1">
                    Leadership Philosophy
                  </div>
                  <div className="text-white text-sm sm:text-base font-bold tracking-wide">
                    {activeMember.philosophy}
                  </div>
                  {activeMember.motto && (
                    <div className="text-neutral-400 text-xs tracking-wider uppercase mt-1.5 font-medium">
                      &bull; {activeMember.motto}
                    </div>
                  )}
                </div>
              )}

              {/* Executive Summary / Bio Paragraphs */}
              {activeMember.fullBio && activeMember.fullBio.length > 0 ? (
                <div className="space-y-4 mb-8 font-raleway text-neutral-300 text-sm md:text-base leading-relaxed">
                  {activeMember.fullBio.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              ) : (
                <p className="font-raleway text-neutral-300 text-sm md:text-base leading-relaxed mb-8">
                  {activeMember.bio}
                </p>
              )}

              {/* Key Leadership Priorities & Focus Areas */}
              {activeMember.priorities && activeMember.priorities.length > 0 && (
                <div className="border-t border-white/10 pt-6 mb-8">
                  <h5 className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold mb-4">
                    Key Leadership Priorities &amp; Governance Focus
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeMember.priorities.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-white/[0.02] border border-white/10 text-xs text-neutral-200 font-raleway flex items-center space-x-2.5 hover:border-[#ff264a]/30 transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff264a] flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Professional Leadership & Institutional Credentials */}
              <div className="border-t border-white/10 pt-6 mb-8">
                <h5 className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold mb-4">
                  Professional Leadership &amp; Institutional Credentials
                </h5>
                <div className="space-y-3">
                  {activeMember.credentials.map((cred, i) => (
                    <div
                      key={i}
                      className="flex items-start space-x-3 p-3.5 bg-white/[0.02] border border-white/10 text-xs sm:text-sm text-neutral-200 font-raleway hover:border-[#ff264a]/30 transition-colors"
                    >
                      <CheckCircle2 size={18} className="text-[#ff264a] flex-shrink-0 mt-0.5" />
                      <span>{cred}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={handleCloseProfile}
                  className="the-button"
                >
                  <span>← Return to All Leaders</span>
                </button>
                <button
                  onClick={handleNextMember}
                  className="px-6 py-3 border border-white/20 text-white font-montserrat text-xs uppercase tracking-widest hover:border-[#ff264a] hover:text-[#ff264a] transition-colors"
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
