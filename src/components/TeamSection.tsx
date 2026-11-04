'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, CheckCircle2, ShieldCheck, Mail, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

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

const INITIAL_TEAM: TeamMember[] = [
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
  {
    id: '04',
    name: 'Sudheena Vinod',
    role: 'Director and Women Entrepreneur',
    badge: 'Director & Entrepreneur',
    department: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
    image: '/assets/team_sudheena_vinod_board.jpg',
    bio: 'Accomplished entrepreneur and board director directing women entrepreneurship, social enterprise initiatives, and cooperative empowerment programs.',
    philosophy: 'Enterprise • Equity • Empowerment',
    motto: 'Fostering Innovation. Empowering Women. Building Community Prosperity.',
    credentials: [
      'Director – Salford Multi-State Housing and Construction Cooperative Society Limited',
      'Women Entrepreneur – Pioneering community enterprise and commercial initiatives',
      'Enterprise Development – Driving member-led cooperative business ecosystems',
      'Women Empowerment – Promoting self-reliance, leadership, and financial independence for women',
      'Social & Community Leadership – Fostering inclusive growth and cooperative stewardship',
      'Cooperative Governance – Strategic board oversight and member-oriented value creation',
    ],
  },
];

const ML_TEAM: Record<string, {
  name: string;
  role: string;
  badge: string;
  department: string;
  bio: string;
  philosophy?: string;
  motto?: string;
  credentials: string[];
}> = {
  '01': {
    name: 'സുശാന്ത് ലാൽ കൃഷ്ണൻ',
    role: 'ചെയർമാൻ',
    badge: 'ചെയർമാൻ',
    department: 'സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡ്',
    bio: 'സുതാര്യമായ ഭരണനിർവ്വഹണം, സഹകരണ ഭവന നിർമ്മാണം, സാമൂഹിക സംരംഭങ്ങൾ എന്നിവയിലൂടെ സുസ്ഥിര സാമ്പത്തിക-സാമൂഹിക പുരോഗതി ലക്ഷ്യമിടുന്ന സഹകരണ പ്രവർത്തകനും ഉപഭോക്തൃ അവകാശ സംരക്ഷകനും.',
    philosophy: 'വിശ്വാസ്യത • സുതാര്യത • പരിവർത്തനം',
    motto: 'ഒരുമിച്ച് പണിയാം. ഒരുമിച്ച് വളരാം. രാഷ്ട്രത്തെ സേവിക്കാം.',
    credentials: [
      'ചെയർമാൻ – സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് ഹൗസിംഗ് & കൺസ്ട്രക്ഷൻ കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡ്',
      'സ്ഥാപകനും മാനേജിംഗ് ഡയറക്ടറും – സ്റ്റാർ സിറ്റി അഡ്വർടൈസേഴ്സ് പ്രൈവറ്റ് ലിമിറ്റഡ്, കണ്ണൂർ',
      'ജില്ലാ സെക്രട്ടറി – അഖില ഭാരതീയ ഗ്രാഹക് പഞ്ചായത്ത് (ABGP), കണ്ണൂർ ജില്ല',
      'ഉപഭോക്തൃ അവകാശ സംരക്ഷണം – ഉപഭോക്തൃ അവബോധവും ധാർമ്മിക വ്യാപാരവും',
      'സുതാര്യ ഭരണനിർവ്വഹണം – ഉത്തരവാദിത്തമുള്ള ഭരണവും കാര്യക്ഷമമായ വിഭവ വിനിയോഗവും',
      'അംഗകേന്ദ്രീകൃത ഭവനനിർമ്മാണം – സുസ്ഥിരവും വിശ്വസനീയവുമായ നിർമ്മാണ പദ്ധതികൾ',
    ],
  },
  '02': {
    name: 'ഡോ. കെ. യു. ഷാജി ശർമ്മ',
    role: 'ഡയറക്ടർ & നാഷണൽ ബിസിനസ് ഡെവലപ്‌മെന്റ് ഓഫീസർ',
    badge: 'ഡയറക്ടർ & NBDO',
    department: 'സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് ഹൗസിംഗ് ആൻഡ് കൺസ്ട്രക്ഷൻ കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡ്',
    bio: 'കോർപ്പറേറ്റ് നിയമാനുസൃത നിർവ്വഹണം, ബിസിനസ് മോട്ടിവേഷൻ, സോഷ്യൽ എന്റർപ്രൈസ് രംഗങ്ങളിലെ പ്രഗത്ഭനായ നേതാവ്. ദേശീയ തലത്തിലുള്ള ബിസിനസ് വികസനത്തിനും വളർച്ചയ്ക്കും നേതൃത്വം നൽകുന്നു.',
    philosophy: 'അനുസരണ • നേതൃത്വം • സാമൂഹിക സംരംഭം',
    motto: 'സംരംഭങ്ങളെ ശാക്തീകരിക്കുക. സമൂഹത്തിന്റെ വളർച്ച ഉറപ്പാക്കുക.',
    credentials: [
      'ഡയറക്ടർ & നാഷണൽ ബി.ഡി.ഒ – സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡ്',
      'ജനറൽ സെക്രട്ടറി – ഓൾ ഇന്ത്യ നിധി ഫെഡറേഷൻ (ദേശീയ നിയന്ത്രണ ഏകോപനം)',
      'ബോർഡ് ഡയറക്ടർ & കംപ്ലയൻസ് മാനേജർ – സുവർണ്ണകുംഭ് നിധി ലിമിറ്റഡ്',
      'ഡയറക്ടർ – എളനാട് ശ്രീകൃഷ്ണ സേവാ ഫൗണ്ടേഷൻ (സാമൂഹിക സേവന രംഗം)',
      'യോഗയിൽ പിഎച്ച്.ഡി – അക്കാദമിക് ഗവേഷകനും മോട്ടിവേഷണൽ മെന്ററും',
      'എഴുത്തുകാരൻ – "ദ ഫോർ വേദാസ്", "നിധി ഓപ്പറേഷണൽ ബ്ലൂപ്രിന്റ്", "ലഘു പൂജാ പദ്ധതി" തുടങ്ങിയ ഗ്രന്ഥങ്ങളുടെ രചയിതാവ്',
    ],
  },
  '03': {
    name: 'അജയകുമാർ മീനോത്ത്',
    role: 'ചീഫ് എക്സിക്യൂട്ടീവ് ഓഫീസർ (CEO)',
    badge: 'സി.ഇ.ഒ (CEO)',
    department: 'സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് ഹൗസിംഗ് ആൻഡ് കൺസ്ട്രക്ഷൻ കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡ്',
    bio: 'കേരള സർക്കാരിന്റെ മുൻ ജില്ലാ പ്ലാനിംഗ് ഓഫീസറും മുതിർന്ന ഭരണാധികാരിയും. എക്സിക്യൂട്ടീവ് ഭരണനിർവ്വഹണം, മേഖലാ വികസനം, അടിസ്ഥാന സൗകര്യങ്ങളുടെ ആസൂത്രണം എന്നിവയ്ക്ക് നേതൃത്വം നൽകുന്നു.',
    philosophy: 'പൊതുഭരണം • തന്ത്രപരമായ ആസൂത്രണം • സുതാര്യത',
    motto: 'കൃത്യമായ ആസൂത്രണം. സുതാര്യമായ നിർവ്വഹണം. സുസ്ഥിരമായ വികസനം.',
    credentials: [
      'ചീഫ് എക്സിക്യൂട്ടീവ് ഓഫീസർ (CEO) – സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡ്',
      'മുൻ ജില്ലാ പ്ലാനിംഗ് ഓഫീസർ (DPO) – കേരള സർക്കാർ (കാസർഗോഡ് ജില്ല)',
      'മേഖലാ അടിസ്ഥാന സൗകര്യ ആസൂത്രണം – പബ്ലിക് ഫണ്ട് വിനിയോഗവും വികസന പദ്ധതികളുടെ ഏകോപനവും',
      'പബ്ലിക് ഓംബുഡ്സ്മാൻ & സമിതി അംഗം – വിവിധ സർക്കാർ, സ്റ്റാറ്റ്യൂട്ടറി ഭരണ സമിതികൾ',
      'അക്കാദമിക് ഭരണനിർവ്വഹണം – കണ്ണൂർ സർവ്വകലാശാലയുമായുള്ള ഭരണപരമായ പ്രവർത്തനങ്ങൾ',
      'പൊതുഭരണ നയങ്ങൾ – സുതാര്യ ഭരണവും സഹകരണ പദ്ധതികളുടെ സമയബന്ധിത നിർവ്വഹണവും',
    ],
  },
  '04': {
    name: 'സുധീന വിനോദ്',
    role: 'ഡയറക്ടർ & വനിതാ സംരംഭക',
    badge: 'ഡയറക്ടർ & സംരംഭക',
    department: 'സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് ഹൗസിംഗ് ആൻഡ് കൺസ്ട്രക്ഷൻ കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡ്',
    bio: 'വനിതാ സംരംഭകത്വ വികസനം, സോഷ്യൽ എന്റർപ്രൈസ് സംരംഭങ്ങൾ, സഹകരണ ശാക്തീകരണ പദ്ധതികൾ എന്നിവയ്ക്ക് നേതൃത്വം നൽകുന്ന പ്രമുഖ സംരംഭകയും ബോർഡ് ഡയറക്ടറും.',
    philosophy: 'സംരംഭകത്വം • തുല്യത • ശാക്തീകരണം',
    motto: 'നവീകരണത്തെ പ്രോത്സാഹിപ്പിക്കുക. സ്ത്രീകളെ ശാക്തീകരിക്കുക. സമൂഹത്തിന്റെ പുരോഗതി ഉറപ്പാക്കുക.',
    credentials: [
      'ഡയറക്ടർ – സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് ഹൗസിംഗ് ആൻഡ് കൺസ്ട്രക്ഷൻ കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡ്',
      'വനിതാ സംരംഭക – വാണിജ്യ-സാമൂഹിക സംരംഭകത്വ രംഗത്തെ സജീവ സാന്നിധ്യം',
      'സംരംഭകത്വ വികസനം – അംഗകേന്ദ്രീകൃത സഹകരണ ബിസിനസ് ശൃംഖലകളുടെ ഏകോപനം',
      'സ്ത്രീ ശാക്തീകരണം – സ്ത്രീകളുടെ സ്വയംപര്യാപ്തത, നേതൃപാടവം, സാമ്പത്തിക സ്വാതന്ത്ര്യം എന്നിവ ഉറപ്പാക്കൽ',
      'സാമൂഹിക നേതൃത്വം – സുസ്ഥിരമായ സാമൂഹിക പുരോഗതിയും സഹകരണ ഭരണനിർവ്വഹണവും',
      'സഹകരണ ഭരണം – ബോർഡ് തല മേൽനോട്ടവും അംഗക്ഷേമ പദ്ധതികളും',
    ],
  },
};

export default function TeamSection() {
  const [team, setTeam] = useState<TeamMember[]>(INITIAL_TEAM);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isSlideOpen, setIsSlideOpen] = useState(false);
  const { language, t } = useLanguage();

  useEffect(() => {
    fetch('/api/content', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.team && Array.isArray(data.team) && data.team.length > 0) {
          setTeam(data.team.map((m: {
            id: string;
            name: string;
            roleTitle: string;
            badge?: string;
            department?: string;
            image: string;
            bio: string;
            philosophy?: string;
            motto?: string;
            credentials: string[];
          }) => ({
            id: m.id,
            name: m.name,
            role: m.roleTitle,
            badge: m.badge || m.roleTitle,
            department: m.department || 'Salford Multi-State Cooperative Society Limited',
            image: m.image,
            bio: m.bio,
            philosophy: m.philosophy,
            motto: m.motto,
            credentials: m.credentials || [],
          })));
        }
      })
      .catch((err) => console.debug('CMS content fetch fallback:', err));
  }, []);

  // Set default member for slide panel so transitions are seamless
  const activeMember = selectedMember || team[0];
  const mlActive = ML_TEAM[activeMember.id];
  const activeName = language === 'ml' && mlActive ? mlActive.name : activeMember.name;
  const activeRole = language === 'ml' && mlActive ? mlActive.role : activeMember.role;
  const activeBadge = language === 'ml' && mlActive ? mlActive.badge : activeMember.badge;
  const activeDepartment = language === 'ml' && mlActive ? mlActive.department : activeMember.department;
  const activeBio = language === 'ml' && mlActive ? mlActive.bio : activeMember.bio;
  const activePhilosophy = language === 'ml' && mlActive ? mlActive.philosophy : activeMember.philosophy;
  const activeMotto = language === 'ml' && mlActive ? mlActive.motto : activeMember.motto;
  const activeCredentials = language === 'ml' && mlActive ? mlActive.credentials : activeMember.credentials;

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
          <span>{t('team.headingNumber', '06.')}</span> {t('team.headingTitle', 'Know Our Team')}
        </h2>
        <h3 className="section-subtitle">
          {language === 'ml' ? 'ഭരണസമിതി നേതൃത്വം • ഡയറക്ടർ ബോർഡ്' : 'Board of Directors • Executive Leadership'}
        </h3>
        <p className="font-raleway text-neutral-400 text-sm md:text-base max-w-2xl mx-auto mt-6 text-center leading-relaxed">
          {language === 'ml'
            ? 'പരമാധികാര സഹകരണ ഭരണനിർവ്വഹണം, വൻകിട സിവിൽ ഇൻഫ്രാസ്ട്രക്ചർ, റോബോട്ടിക് ഫാക്ടറി നിർമ്മാണം എന്നിവയെ സംയോജിപ്പിച്ച് സാൽഫോർഡ് മുന്നേറുന്നു.'
            : 'Salford Multi-State Housing and Construction Cooperative Society Limited unites sovereign cooperative governance, heavy civil infrastructure, and robotic architectural prefabrication.'}
        </p>

        <div className="the-line my-12" />
      </div>

      {/* Profiles Interactive Container (Grid Cards + Slide-In Executive Profile Drawer) */}
      <div id="team-profiles-container" className="relative overflow-hidden w-full min-h-[720px]">
        {/* Team Cards Grid (Editorial Architecture Style) */}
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
            {team.map((member) => {
              const mlM = ML_TEAM[member.id];
              const mName = language === 'ml' && mlM ? mlM.name : member.name;
              const mRole = language === 'ml' && mlM ? mlM.role : member.role;
              const mBadge = language === 'ml' && mlM ? mlM.badge : member.badge;
              const mBio = language === 'ml' && mlM ? mlM.bio : member.bio;

              return (
                <div
                  key={member.id}
                  className="group border border-white/10 bg-[#121212] flex flex-col hover:border-[#ff264a]/60 transition-all duration-500 overflow-hidden"
                >
                  {/* Portrait Image Container - Symmetrical 3:4 Aspect Ratio */}
                  <div className="relative w-full aspect-[3/4] overflow-hidden bg-neutral-900">
                    <Image
                      src={member.image}
                      alt={mName}
                      fill
                      className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
                  </div>

                  {/* Content Block */}
                  <div className="p-6 flex flex-col flex-grow text-center bg-[#121212]">
                    {/* Department / Badge */}
                    <div className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-[#ff264a] font-bold mb-2">
                      {mBadge}
                    </div>

                    {/* Member Name */}
                    <h4 className="font-montserrat text-lg font-black text-white uppercase tracking-tight mb-1">
                      {mName}
                    </h4>

                    {/* Role */}
                    <h5 className="font-montserrat text-xs uppercase tracking-wider text-neutral-400 mb-3 min-h-[2.75rem] flex items-center justify-center text-center leading-snug">
                      {mRole}
                    </h5>

                    {/* Hairline Divider */}
                    <div className="w-12 h-[1px] bg-white/20 mx-auto mb-4" />

                    {/* Bio Snippet */}
                    <p className="font-raleway text-neutral-400 text-xs leading-relaxed mb-6 flex-grow">
                      {mBio}
                    </p>

                    {/* Action Button */}
                    <div className="the-button-wrapper mt-auto pt-2 cursor-pointer">
                      <button
                        onClick={() => handleOpenProfile(member)}
                        className="the-button cursor-pointer"
                      >
                        <span>{language === 'ml' ? 'പ്രൊഫൈൽ കാണുക' : 'View Profile'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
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
              <span>{language === 'ml' ? 'എല്ലാ നേതാക്കളിലേക്കും' : 'Back to All Leaders'}</span>
            </button>

            {/* Center Department Tag */}
            <div className="hidden sm:flex items-center space-x-2 text-[10px] font-montserrat uppercase tracking-[0.25em] text-[#ff264a] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff264a] inline-block" />
              <span>{language === 'ml' ? 'ഭരണസമിതി എക്സിക്യൂട്ടീവ് പ്രൊഫൈൽ' : 'Executive Governance Profile'}</span>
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
                <span className="hidden sm:inline">{language === 'ml' ? 'ക്ലോസ്' : 'Close'}</span>
              </button>
            </div>
          </div>

          {/* Profile Content Body */}
          <div className="max-w-6xl mx-auto px-6 md:px-12 py-6 w-full flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: Portrait & Governance Badge */}
              <div className="lg:col-span-4 xl:col-span-4 flex flex-col items-center">
                <div className="relative w-full max-w-[260px] sm:max-w-[280px] aspect-[3/4] overflow-hidden border border-white/20 bg-neutral-900 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                  <Image
                    src={activeMember.image}
                    alt={activeName}
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>

                {/* Secretariat Metadata Strip */}
                <div className="w-full max-w-[260px] sm:max-w-[280px] mt-3 p-2.5 bg-white/[0.03] border border-white/10 flex items-center justify-between text-[11px] font-montserrat text-neutral-400">
                  <div className="flex items-center space-x-1.5">
                    <ShieldCheck size={14} className="text-[#ff264a]" />
                    <span>{language === 'ml' ? 'ഭരണസമിതി' : 'Governing Board'}</span>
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
                  [ {activeBadge} &bull; {activeDepartment} ]
                </div>

                <h3 className="font-montserrat text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-white tracking-tight mb-1.5">
                  {activeName}
                </h3>

                <h4 className="font-montserrat text-xs sm:text-sm font-bold uppercase tracking-widest text-neutral-300 mb-3">
                  {activeRole}
                </h4>

                <div className="w-16 h-[2px] bg-[#ff264a] mb-3.5" />

                {/* Philosophy & Motto Banner */}
                {activePhilosophy && (
                  <div className="mb-3.5 p-3 bg-white/[0.03] border-l-2 border-[#ff264a] font-montserrat">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#ff264a] font-bold">
                        {language === 'ml' ? 'ദർശനം:' : 'Philosophy:'}
                      </span>
                      <span className="text-white text-xs font-semibold tracking-wide">
                        {activePhilosophy}
                      </span>
                      {activeMotto && (
                        <span className="text-neutral-400 text-xs italic font-raleway hidden sm:inline">
                          &bull; &ldquo;{activeMotto}&rdquo;
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Concise Executive Summary */}
                <p className="font-raleway text-neutral-300 text-xs sm:text-sm leading-relaxed mb-4">
                  {activeBio}
                </p>

                {/* Pointed Leadership & Credentials Grid */}
                <div className="border-t border-white/10 pt-3.5 mb-5">
                  <h5 className="font-montserrat text-[11px] uppercase tracking-[0.2em] text-[#ff264a] font-bold mb-3">
                    {language === 'ml' ? 'ഭരണപരിചയവും യോഗ്യതകളും' : 'Professional Leadership & Institutional Credentials'}
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeCredentials.map((cred, i) => (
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
                    <span>{language === 'ml' ? '← എല്ലാ നേതാക്കളിലേക്കും' : '← Return to All Leaders'}</span>
                  </button>
                  <button
                    onClick={handleNextMember}
                    className="px-5 py-2.5 border border-white/20 text-white font-montserrat text-xs uppercase tracking-widest hover:border-[#ff264a] hover:text-[#ff264a] transition-colors cursor-pointer"
                  >
                    {language === 'ml' ? 'അടുത്ത പ്രൊഫൈൽ →' : 'Next Profile →'}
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
