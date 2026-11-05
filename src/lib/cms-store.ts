import fs from 'fs';
import path from 'path';
import { prisma } from './prisma';

export interface CMSTeamMember {
  id: string;
  name: string;
  roleTitle: string;
  department?: string;
  badge?: string;
  image: string;
  bio: string;
  malayalamBio?: string;
  philosophy?: string;
  motto?: string;
  credentials: string[];
  order: number;
  isHidden: boolean;
  category: string;
}

export interface CMSProject {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  category: 'all' | 'highway' | 'modular';
  description: string;
  specs: string[];
  image: string;
  order: number;
  isFeatured: boolean;
}

export interface CMSFact {
  id: string;
  number: string;
  title: string;
  order: number;
  isPrimary: boolean;
}

export interface CMSContactInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status: 'UNREAD' | 'READ' | 'ARCHIVED';
  createdAt: string;
}

export interface CMSSiteSettings {
  regNumber: string;
  corporateHQ: string;
  address: string;
  email: string;
  phone: string;
  statusNotice: string;
}

export interface CMSAboutData {
  headingNumber: string;
  subtitle: string;
  quote: string;
  quoteAuthor: string;
  project1Title: string;
  project1Desc: string;
  project1LinkText: string;
  project1LinkHref: string;
  project2Title: string;
  project2Desc: string;
  project2LinkText: string;
  project2LinkHref: string;
}

export interface CMSMissionVisionData {
  headingNumber: string;
  subtitle: string;
  intro: string;
  missionBadge: string;
  missionTitle: string;
  missionStatement: string;
  missionPillars: { title: string; desc: string }[];
  visionBadge: string;
  visionTitle: string;
  visionStatement: string;
  visionMilestones: { title: string; desc: string }[];
}

export interface CMSDivision {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  linkText: string;
  linkHref: string;
  order: number;
}

export interface CMSImpact {
  id: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  order: number;
}

export interface LocalCmsData {
  team: CMSTeamMember[];
  projects: CMSProject[];
  facts: CMSFact[];
  inquiries: CMSContactInquiry[];
  settings: CMSSiteSettings;
  about: CMSAboutData;
  missionVision: CMSMissionVisionData;
  divisions: CMSDivision[];
  impacts: CMSImpact[];
}

// Initial fallback dataset
const INITIAL_DATA: LocalCmsData = {
  team: [
    {
      id: '01',
      name: 'Sushanthlal Krishnan',
      roleTitle: 'Chairman',
      badge: 'Chairman',
      department: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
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
      order: 1,
      isHidden: false,
      category: 'LEADERSHIP',
    },
    {
      id: '02',
      name: 'Dr. K U Shaji Sharma',
      roleTitle: 'Director & National Business Development Officer',
      badge: 'Director & NBDO',
      department: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
      image: '/assets/team_shaji_sharma.jpg',
      bio: 'Accomplished leader in corporate compliance, business motivation, and social enterprise, directing national business development, regulatory compliance, and institutional growth.',
      malayalamBio: 'ബിസിനസ് മോട്ടിവേഷൻ, സാമൂഹിക-സേവന രംഗങ്ങൾ, കോർപ്പറേറ്റ് കംപ്ലയൻസ് മാനേജ്‌മെന്റ്. അഖിലേന്ത്യാ നിധി ഫെഡറേഷൻ ജനറൽ സെക്രട്ടറി. സുവർണ്ണകുംഭം നിധി ലിമിറ്റഡ് ഡയറക്ടർ ബോർഡ് അംഗം / കംപ്ലയൻസ് മാനേജർ. എലനാട് ശ്രീകൃഷ്ണ സേവ ഫൗണ്ടേഷൻ ഡയറക്ടർ.',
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
      order: 2,
      isHidden: false,
      category: 'LEADERSHIP',
    },
    {
      id: '03',
      name: 'Ajayakumar Meenoth',
      roleTitle: 'Chief Executive Officer',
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
      order: 3,
      isHidden: false,
      category: 'LEADERSHIP',
    },
    {
      id: '04',
      name: 'Sudheena Vinod',
      roleTitle: 'Director and Women Entrepreneur',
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
      order: 4,
      isHidden: false,
      category: 'LEADERSHIP',
    },
    {
      id: '05',
      name: 'Soudha Basheer',
      roleTitle: 'Director - Coordination',
      badge: 'Director - Coordination',
      department: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
      image: '/assets/team_soudha_basheer_hijab.jpg',
      bio: 'Dedicated cooperative director spearheading inter-departmental coordination, stakeholder liaison, member welfare synchronization, and seamless execution across regional initiatives.',
      philosophy: 'Coordination • Unity • Execution',
      motto: 'Connecting Communities. Synchronizing Vision. Delivering Excellence.',
      credentials: [
        'Director (Coordination) – Salford Multi-State Housing and Construction Cooperative Society Limited',
        'Inter-Departmental Synergy – Aligning administrative, operational, and field divisions',
        'Member Liaison & Welfare – Facilitating responsive member engagement and support networks',
        'Project Coordination – Streamlining execution across housing and infrastructure initiatives',
        'Community Outreach – Strengthening grassroots cooperative participation and inclusivity',
        'Organizational Governance – Ensuring collaborative decision-making and timely delivery',
      ],
      order: 5,
      isHidden: false,
      category: 'LEADERSHIP',
    },
    {
      id: '06',
      name: 'Suresh Kumar',
      roleTitle: 'Director - Administration',
      badge: 'Director - Administration',
      department: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
      image: '/assets/team_suresh_kumar_v3.jpg',
      bio: 'Experienced administrative director overseeing institutional operations, statutory compliance workflows, human resource governance, and organizational efficiency across cooperative divisions.',
      philosophy: 'Administration • Discipline • Excellence',
      motto: 'Streamlining Operations. Upholding Integrity. Empowering Institutions.',
      credentials: [
        'Director (Administration) – Salford Multi-State Housing and Construction Cooperative Society Limited',
        'Institutional Administration – Directing corporate operations, policies, and administrative frameworks',
        'Operational Governance – Ensuring smooth day-to-day execution across regional centers',
        'Resource & Facility Management – Optimizing organizational assets and infrastructure logistics',
        'Member Service Administration – Standardizing responsive administrative support for cooperative members',
        'Statutory & Internal Compliance – Upholding transparent record-keeping and institutional accountability',
      ],
      order: 6,
      isHidden: false,
      category: 'LEADERSHIP',
    },
  ],
  projects: [
    {
      id: '01',
      title: 'Capsule Modular Pod',
      tag: 'Modular Homes &bull; Factory Build',
      subtitle: 'Precision Galvanized Steel • 30–60 Days',
      category: 'modular' as const,
      image: '/assets/salford_smart_modular_home.jpg',
      description:
        'Robotic factory-calibrated structural steel capsule pod. Precision climate-controlled prefabrication delivering luxury panoramic living with zero on-site construction waste.',
      specs: [
        'Galvanized High-Tensile Steel Structure',
        'Move-in Ready in 30 to 60 Days',
        '80% Women-Led Engineering & Welding',
        'Triple-Glazed Thermal Acoustical Glass',
      ],
      order: 1,
      isFeatured: true,
    },
    {
      id: '02',
      title: 'Central Highway Plaza',
      tag: 'Highway City &bull; 4-Acre Campus',
      subtitle: 'Standardized Transit Boulevard • NH-66',
      category: 'highway' as const,
      image: '/assets/twilight_campus.jpg',
      description:
        '4-acre standardized highway wayside campus on Kerala NH-66 corridor. Designed for passenger renewal with illuminated boulevards, family recreation, and 24/7 security.',
      specs: [
        'Standardized 4.0-Acre Modular Footprint',
        'Direct NH-66 Acceleration Deceleration Lanes',
        'Integrated 24/7 CCTV & Security Command',
        'Illuminated Pedestrian Green Trails',
      ],
      order: 2,
      isFeatured: true,
    },
    {
      id: '03',
      title: '350kW EV Supergrids',
      tag: 'Highway City &bull; Clean Energy',
      subtitle: 'Ultra-Fast Multi-Bay Charging • Liquid Cooled',
      category: 'highway' as const,
      image: '/assets/ev_charging_hub.jpg',
      description:
        'High-voltage DC fast charging hubs capable of powering commercial haulers and passenger EVs from 10% to 80% in under 18 minutes, reserved seamlessly via NexMile app.',
      specs: [
        '350kW Liquid-Cooled Heavy CCS2 Dispensers',
        'Dynamic Multi-Vehicle Power Balancing',
        'Automated Slot Booking via NexMile App',
        'Dedicated Commercial Freight Charging Bays',
      ],
      order: 3,
      isFeatured: true,
    },
    {
      id: '04',
      title: 'Executive Suites & Cowork',
      tag: 'Highway City &bull; Business Hub',
      subtitle: 'Acoustic Isolation • Gigabit Fiber',
      category: 'highway' as const,
      image: '/assets/meeting_room.jpg',
      description:
        'Soundproofed meeting cubicles, digital nomad workstations, and conference facilities built for executive travelers managing enterprise business on the road.',
      specs: [
        'Dedicated 1Gbps Redundant Optical Fiber',
        'Private Video Conferencing Studios',
        'Smart Access Keycard Integration',
        'Silent Acoustic Engineering (STC 50+)',
      ],
      order: 4,
      isFeatured: true,
    },
    {
      id: '05',
      title: 'Rest & Renewal Dormitories',
      tag: 'Highway City &bull; Hospitality',
      subtitle: 'Acoustic Soundproofing • Private Pods',
      category: 'highway' as const,
      image: '/assets/salford_dormitory_interior.jpg',
      description:
        'Micro-hotel suites and quiet driver rejuvenation capsules designed to eradicate driver fatigue on national highways through climate-controlled sleep chambers.',
      specs: [
        'Medical-Grade HEPA Air Filtration',
        'Sound-Attenuated Private Sleep Pods',
        'Touchless RFID Check-In & Security',
        'Fresh Linen & Sanitized Ensuite Bathrooms',
      ],
      order: 5,
      isFeatured: true,
    },
    {
      id: '06',
      title: 'Aviation Vertiport',
      tag: 'Highway City &bull; Drone & Aviation',
      subtitle: 'eVTOL & Air Ambulance Landing Pad • Rooftop',
      category: 'highway' as const,
      image: '/assets/salford_helipad.jpg',
      description:
        'Engineered rooftop helipad and autonomous drone vertiport enabling rapid medical transit, organ logistics, and next-generation regional air taxi connections.',
      specs: [
        'DGCA-Compliant Reinforced Rooftop Pad',
        'Emergency Air-Ambulance Evacuation Ready',
        'Heavy-Lift Medical Logistics Drone Port',
        'Automated Perimeter Weather Instrumentation',
      ],
      order: 6,
      isFeatured: true,
    },
    {
      id: '07',
      title: 'Sanitation Architecture',
      tag: 'Highway City &bull; Sanitation Standards',
      subtitle: 'Touchless Hygiene • Luxury Dressing Suites',
      category: 'highway' as const,
      image: '/assets/salford_modern_washroom.jpg',
      description:
        'Hospital-grade contactless sanitation suites, dedicated baby-care stations, shower booths, and barrier-free universal access exceeding international airport standards.',
      specs: [
        '100% Contactless Sensor Faucets & Flushers',
        'Private Heated Shower & Dressing Cubicles',
        'Dedicated Sanitary Napkin Vending & Disposal',
        'ADA-Compliant Wheelchair Accessibility',
      ],
      order: 7,
      isFeatured: true,
    },
    {
      id: '08',
      title: 'Kids & Community Park',
      tag: 'Highway City &bull; Recreation & Dining',
      subtitle: 'Open Green Spaces • Safe Play Enclosures',
      category: 'highway' as const,
      image: '/assets/salford_kids_play_area.jpg',
      description:
        'Safe, enclosed landscape parklands designed for families and pets traveling through the highway corridor, featuring indigenous plants and certified play surfaces.',
      specs: [
        'Impact-Absorbing Rubberized Flooring',
        'Native Indigenous Shade Trees & Bio-Swales',
        'Dedicated Pet Hydration & Walking Stations',
        'Perimeter Fencing & Direct CCTV Surveillance',
      ],
      order: 8,
      isFeatured: true,
    },
  ],
  facts: [
    {
      id: '01',
      number: '350 kW',
      title: 'EV Supergrids',
      order: 1,
      isPrimary: true,
    },
    {
      id: '02',
      number: '4.0 Acres',
      title: 'Highway Plazas',
      order: 2,
      isPrimary: true,
    },
    {
      id: '03',
      number: '30–60 Days',
      title: 'Factory Delivery',
      order: 3,
      isPrimary: false,
    },
    {
      id: '04',
      number: '80%',
      title: 'Women Workforce',
      order: 4,
      isPrimary: false,
    },
  ],
  inquiries: [
    {
      id: 'inq-01',
      name: 'Kerala Highway Infrastructure Division',
      email: 'projects@kerala-highways.gov.in',
      phone: '+91 94471 23456',
      message: 'Inquiring regarding NH-66 corridor wayside amenity site feasibility in Kannur and Kozhikode stretches.',
      status: 'READ' as const,
      createdAt: '2026-10-28T10:30:00Z',
    },
  ],
  settings: {
    regNumber: 'MSCS/CR/1691/2026',
    corporateHQ: 'Kannur, Kerala',
    address: 'Salford Multi-State Housing and Construction Cooperative Society Limited, Kannur, Kerala, India',
    email: 'secretariat@salfordcooperative.com',
    phone: '+91 497 270 0000',
    statusNotice: 'Statutory Multi-State Cooperative Society registered under MSCS Act 2002 by the Ministry of Cooperation, Government of India.',
  },
  about: {
    headingNumber: '01.',
    subtitle: 'National Cooperative Enterprise • Reg: MSCS/CR/1691/2026',
    quote: "Salford Multi-State Housing and Construction Cooperative Society Limited engineers India's next-generation infrastructure—pioneering ultra-fast highway supergrids and precision factory-built modular architecture.",
    quoteAuthor: '— Salford Central Command • Ministry of Cooperation, Govt. of India',
    project1Title: 'Project 01 • Highway City',
    project1Desc: "Standardized 4-acre highway wayside cities engineered along Kerala's National Highway 66 corridor. Providing heavy 350kW DC EV supercharging, executive business boardrooms, rest suites, snooze pods, and rooftop vertiports.",
    project1LinkText: 'Explore Highway Plazas →',
    project1LinkHref: '#services',
    project2Title: 'Project 02 • Modular Homes',
    project2Desc: 'Next-generation precision steel capsule homes fabricated in climate-controlled robotic factories. Move-in ready in 30 to 60 days with zero on-site waste, engineered by a pioneering 80% women technical workforce.',
    project2LinkText: 'Explore Modular Architecture →',
    project2LinkHref: '#services',
  },
  missionVision: {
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
  },
  divisions: [
    {
      id: '01',
      title: 'Highway Supergrid Plazas',
      subtitle: 'Project 01 &bull; 4-Acre Corridor Hubs',
      description: 'Standardized 4-acre smart wayside cities along the National Highway 66 spine. Delivering 350kW DC ultra-fast electric vehicle supergrids, executive suites, snooze pods, family transit diners, and emergency aerial vertiports.',
      image: '/assets/ev_charging_hub.jpg',
      linkText: 'View Infrastructure',
      linkHref: '#works',
      order: 1,
    },
    {
      id: '02',
      title: 'Smart Modular Homes',
      subtitle: 'Project 02 &bull; Factory Precision Architecture',
      description: 'Precision-engineered steel capsule homes constructed inside state-of-the-art robotic manufacturing plants. 30 to 60-day rapid delivery, zero on-site construction waste, fully insulated, earthquake resistant, led by an 80% women engineering workforce.',
      image: '/assets/salford_smart_modular_home.jpg',
      linkText: 'Explore Modular Models',
      linkHref: '#works',
      order: 2,
    },
    {
      id: '03',
      title: 'NexMile Transit Platform',
      subtitle: 'Digital Mobility Super-App Ecosystem',
      description: 'Integrated digital mobility application powering real-time EV charger queuing, snooze pod access, meeting room booking, food pre-ordering, and transparent cooperative member equity verification across all highway nodes.',
      image: '/assets/meeting_room.jpg',
      linkText: 'Learn About NexMile',
      linkHref: '#contact',
      order: 3,
    },
  ],
  impacts: [
    {
      id: '01',
      badge: 'Workforce Inclusion',
      title: '80% Women Engineering Workforce',
      description: 'Pioneering inclusive advanced manufacturing by placing certified women technicians and engineers at the helm of CNC robotic cutting, automated frame assembly, and quality assurance.',
      image: '/assets/salford_smart_modular_home.jpg',
      order: 1,
    },
    {
      id: '02',
      badge: 'Vision 2035',
      title: '5,000 Certified Green Jobs',
      description: 'Building long-term employment corridors across Kerala through technical modular fabrication, renewable supergrid management, and standardized hospitality operations.',
      image: '/assets/twilight_campus.jpg',
      order: 2,
    },
    {
      id: '03',
      badge: 'Circular Ecology',
      title: 'Zero On-Site Construction Waste',
      description: 'Factory-controlled steel prefabrication eradicates wet concrete runoff, limits neighborhood disruption, and reduces lifecycle building carbon emissions by over 45%.',
      image: '/assets/campus_clean.jpg',
      order: 3,
    },
  ],
};

const DATA_FILE_PATH = path.join(process.cwd(), 'data', 'cms-data.json');

function ensureDataFile() {
  const dir = path.dirname(DATA_FILE_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE_PATH)) {
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(INITIAL_DATA, null, 2), 'utf-8');
  }
}

function readLocalData(): LocalCmsData {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(DATA_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return {
      ...INITIAL_DATA,
      ...parsed,
      about: parsed.about || INITIAL_DATA.about,
      missionVision: parsed.missionVision || INITIAL_DATA.missionVision,
      divisions: parsed.divisions || INITIAL_DATA.divisions,
      impacts: parsed.impacts || INITIAL_DATA.impacts,
    };
  } catch {
    return INITIAL_DATA;
  }
}

function writeLocalData(data: LocalCmsData) {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

// Check if PostgreSQL Prisma is active and connected
export function hasDatabaseUrl(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.length > 5);
}

// ----------------- TEAM OPERATIONS -----------------
export async function getTeamMembers(includeHidden = false): Promise<CMSTeamMember[]> {
  if (hasDatabaseUrl()) {
    try {
      const records = await prisma.teamMember.findMany({
        where: includeHidden ? undefined : { isHidden: false },
        orderBy: { order: 'asc' },
      });
      if (records.length > 0) {
        return records.map((r) => ({
          id: r.id,
          name: r.name,
          roleTitle: r.roleTitle,
          department: r.organization || 'Salford Multi-State Housing and Construction Cooperative Society Limited',
          image: r.image,
          bio: r.bio,
          malayalamBio: r.malayalamBio || undefined,
          credentials: (r.bio ? r.bio.split('\n').filter((l) => l.trim().length > 0) : []),
          order: r.order,
          isHidden: r.isHidden,
          category: r.category,
        }));
      }
    } catch (err) {
      console.warn('Prisma getTeamMembers failed, falling back to local store:', err);
    }
  }

  const data = readLocalData();
  let list = data.team;
  if (!includeHidden) {
    list = list.filter((m) => !m.isHidden);
  }
  return list.sort((a, b) => a.order - b.order);
}

export async function saveTeamMember(member: CMSTeamMember): Promise<CMSTeamMember> {
  const data = readLocalData();
  const existingIdx = data.team.findIndex((m) => m.id === member.id);

  if (existingIdx >= 0) {
    data.team[existingIdx] = { ...data.team[existingIdx], ...member };
  } else {
    data.team.push(member);
  }
  writeLocalData(data);

  if (hasDatabaseUrl()) {
    try {
      await prisma.teamMember.upsert({
        where: { id: member.id },
        update: {
          name: member.name,
          roleTitle: member.roleTitle,
          organization: member.department,
          bio: member.credentials.join('\n'),
          malayalamBio: member.malayalamBio,
          image: member.image,
          order: member.order,
          isHidden: member.isHidden,
          category: member.category,
        },
        create: {
          id: member.id,
          name: member.name,
          roleTitle: member.roleTitle,
          organization: member.department,
          bio: member.credentials.join('\n'),
          malayalamBio: member.malayalamBio,
          image: member.image,
          order: member.order,
          isHidden: member.isHidden,
          category: member.category,
        },
      });
    } catch (err) {
      console.warn('Prisma team upsert failed:', err);
    }
  }

  return member;
}

export async function deleteTeamMember(id: string): Promise<boolean> {
  const data = readLocalData();
  data.team = data.team.filter((m) => m.id !== id);
  writeLocalData(data);

  if (hasDatabaseUrl()) {
    try {
      await prisma.teamMember.delete({ where: { id } });
    } catch (err) {
      console.warn('Prisma team delete failed:', err);
    }
  }
  return true;
}

// ----------------- PROJECTS OPERATIONS -----------------
export async function getProjects(): Promise<CMSProject[]> {
  if (hasDatabaseUrl()) {
    try {
      const records = await prisma.project.findMany({
        orderBy: { order: 'asc' },
      });
      if (records.length > 0) {
        return records.map((r) => ({
          id: r.id,
          title: r.title,
          subtitle: r.subtitle || '',
          tag: r.categoryTag,
          category: (r.categoryTag.toLowerCase().includes('modular') ? 'modular' : 'highway'),
          description: r.description,
          specs: Array.isArray(r.specs) ? (r.specs as string[]) : [],
          image: r.image,
          order: r.order,
          isFeatured: r.isFeatured,
        }));
      }
    } catch (err) {
      console.warn('Prisma getProjects failed, falling back to local store:', err);
    }
  }

  const data = readLocalData();
  return data.projects.sort((a, b) => a.order - b.order);
}

export async function saveProject(project: CMSProject): Promise<CMSProject> {
  const data = readLocalData();
  const existingIdx = data.projects.findIndex((p) => p.id === project.id);

  if (existingIdx >= 0) {
    data.projects[existingIdx] = { ...data.projects[existingIdx], ...project };
  } else {
    data.projects.push(project);
  }
  writeLocalData(data);

  if (hasDatabaseUrl()) {
    try {
      await prisma.project.upsert({
        where: { id: project.id },
        update: {
          title: project.title,
          subtitle: project.subtitle,
          categoryTag: project.tag,
          description: project.description,
          specs: project.specs,
          image: project.image,
          order: project.order,
          isFeatured: project.isFeatured,
        },
        create: {
          id: project.id,
          title: project.title,
          subtitle: project.subtitle,
          categoryTag: project.tag,
          description: project.description,
          specs: project.specs,
          image: project.image,
          order: project.order,
          isFeatured: project.isFeatured,
        },
      });
    } catch (err) {
      console.warn('Prisma project upsert failed:', err);
    }
  }

  return project;
}

export async function deleteProject(id: string): Promise<boolean> {
  const data = readLocalData();
  data.projects = data.projects.filter((p) => p.id !== id);
  writeLocalData(data);

  if (hasDatabaseUrl()) {
    try {
      await prisma.project.delete({ where: { id } });
    } catch (err) {
      console.warn('Prisma project delete failed:', err);
    }
  }
  return true;
}

// ----------------- FACTS OPERATIONS -----------------
export async function getFacts(): Promise<CMSFact[]> {
  if (hasDatabaseUrl()) {
    try {
      const records = await prisma.fact.findMany({
        orderBy: { order: 'asc' },
      });
      if (records.length > 0) {
        return records.map((r) => ({
          id: r.id,
          number: r.number,
          title: r.title,
          order: r.order,
          isPrimary: r.isPrimary,
        }));
      }
    } catch (err) {
      console.warn('Prisma getFacts failed:', err);
    }
  }

  const data = readLocalData();
  return data.facts.sort((a, b) => a.order - b.order);
}

export async function saveFact(fact: CMSFact): Promise<CMSFact> {
  const data = readLocalData();
  const existingIdx = data.facts.findIndex((f) => f.id === fact.id);

  if (existingIdx >= 0) {
    data.facts[existingIdx] = fact;
  } else {
    data.facts.push(fact);
  }
  writeLocalData(data);

  if (hasDatabaseUrl()) {
    try {
      await prisma.fact.upsert({
        where: { id: fact.id },
        update: {
          number: fact.number,
          title: fact.title,
          order: fact.order,
          isPrimary: fact.isPrimary,
        },
        create: {
          id: fact.id,
          number: fact.number,
          title: fact.title,
          order: fact.order,
          isPrimary: fact.isPrimary,
        },
      });
    } catch (err) {
      console.warn('Prisma fact upsert failed:', err);
    }
  }

  return fact;
}

// ----------------- CONTACT INQUIRIES -----------------
export async function getInquiries(): Promise<CMSContactInquiry[]> {
  if (hasDatabaseUrl()) {
    try {
      const records = await prisma.contactInquiry.findMany({
        orderBy: { createdAt: 'desc' },
      });
      if (records.length > 0) {
        return records.map((r) => ({
          id: r.id,
          name: r.name,
          email: r.email,
          phone: r.phone || undefined,
          message: r.message,
          status: r.status as 'UNREAD' | 'READ' | 'ARCHIVED',
          createdAt: r.createdAt.toISOString(),
        }));
      }
    } catch (err) {
      console.warn('Prisma getInquiries failed:', err);
    }
  }

  const data = readLocalData();
  return data.inquiries.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createInquiry(
  inquiry: Omit<CMSContactInquiry, 'id' | 'createdAt' | 'status'>
): Promise<CMSContactInquiry> {
  const newRecord: CMSContactInquiry = {
    id: `inq-${Date.now()}`,
    ...inquiry,
    status: 'UNREAD',
    createdAt: new Date().toISOString(),
  };

  const data = readLocalData();
  data.inquiries.unshift(newRecord);
  writeLocalData(data);

  if (hasDatabaseUrl()) {
    try {
      await prisma.contactInquiry.create({
        data: {
          id: newRecord.id,
          name: newRecord.name,
          email: newRecord.email,
          phone: newRecord.phone,
          message: newRecord.message,
          status: newRecord.status,
        },
      });
    } catch (err) {
      console.warn('Prisma createInquiry failed:', err);
    }
  }

  return newRecord;
}

export async function updateInquiryStatus(
  id: string,
  status: 'UNREAD' | 'READ' | 'ARCHIVED'
): Promise<boolean> {
  const data = readLocalData();
  const item = data.inquiries.find((i) => i.id === id);
  if (item) {
    item.status = status;
    writeLocalData(data);
  }

  if (hasDatabaseUrl()) {
    try {
      await prisma.contactInquiry.update({
        where: { id },
        data: { status },
      });
    } catch (err) {
      console.warn('Prisma updateInquiryStatus failed:', err);
    }
  }
  return true;
}

export async function deleteInquiry(id: string): Promise<boolean> {
  const data = readLocalData();
  data.inquiries = data.inquiries.filter((i) => i.id !== id);
  writeLocalData(data);

  if (hasDatabaseUrl()) {
    try {
      await prisma.contactInquiry.delete({ where: { id } });
    } catch (err) {
      console.warn('Prisma deleteInquiry failed:', err);
    }
  }
  return true;
}

// ----------------- SITE SETTINGS -----------------
export async function getSiteSettings(): Promise<CMSSiteSettings> {
  const data = readLocalData();
  return data.settings;
}

export async function saveSiteSettings(settings: Partial<CMSSiteSettings>): Promise<CMSSiteSettings> {
  const data = readLocalData();
  data.settings = { ...data.settings, ...settings };
  writeLocalData(data);
  return data.settings;
}

// ----------------- ABOUT SECTION -----------------
export async function getAboutData(): Promise<CMSAboutData> {
  const data = readLocalData();
  return data.about;
}

export async function saveAboutData(about: Partial<CMSAboutData>): Promise<CMSAboutData> {
  const data = readLocalData();
  data.about = { ...data.about, ...about };
  writeLocalData(data);
  return data.about;
}

// ----------------- MISSION & VISION -----------------
export async function getMissionVisionData(): Promise<CMSMissionVisionData> {
  const data = readLocalData();
  return data.missionVision;
}

export async function saveMissionVisionData(mv: Partial<CMSMissionVisionData>): Promise<CMSMissionVisionData> {
  const data = readLocalData();
  data.missionVision = { ...data.missionVision, ...mv };
  writeLocalData(data);
  return data.missionVision;
}

// ----------------- DIVISIONS -----------------
export async function getDivisions(): Promise<CMSDivision[]> {
  const data = readLocalData();
  return data.divisions.sort((a, b) => a.order - b.order);
}

export async function saveDivision(division: CMSDivision): Promise<CMSDivision> {
  const data = readLocalData();
  const idx = data.divisions.findIndex((d) => d.id === division.id);
  if (idx >= 0) {
    data.divisions[idx] = division;
  } else {
    data.divisions.push(division);
  }
  writeLocalData(data);
  return division;
}

export async function deleteDivision(id: string): Promise<boolean> {
  const data = readLocalData();
  data.divisions = data.divisions.filter((d) => d.id !== id);
  writeLocalData(data);
  return true;
}

// ----------------- IMPACT SECTION -----------------
export async function getImpacts(): Promise<CMSImpact[]> {
  const data = readLocalData();
  return data.impacts.sort((a, b) => a.order - b.order);
}

export async function saveImpact(impact: CMSImpact): Promise<CMSImpact> {
  const data = readLocalData();
  const idx = data.impacts.findIndex((i) => i.id === impact.id);
  if (idx >= 0) {
    data.impacts[idx] = impact;
  } else {
    data.impacts.push(impact);
  }
  writeLocalData(data);
  return impact;
}

export async function deleteImpact(id: string): Promise<boolean> {
  const data = readLocalData();
  data.impacts = data.impacts.filter((i) => i.id !== id);
  writeLocalData(data);
  return true;
}
