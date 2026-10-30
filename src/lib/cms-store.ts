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

export interface LocalCmsData {
  team: CMSTeamMember[];
  projects: CMSProject[];
  facts: CMSFact[];
  inquiries: CMSContactInquiry[];
  settings: CMSSiteSettings;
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
      name: 'Dr. Priyamvada Kurup',
      roleTitle: 'Director of Workforce & Skilling',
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
      ],
      order: 4,
      isHidden: true,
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
      image: '/assets/dormitory_suite.jpg',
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
      title: 'Eco-Play & Recreation Lawns',
      tag: 'Highway City &bull; Family Spaces',
      subtitle: 'Native Flora • Rubberized Play Zones',
      category: 'highway' as const,
      image: '/assets/kids_play_zone.jpg',
      description:
        'Safe, enclosed landscape parklands designed for families and pets traveling through the highway corridor, featuring indigenous plants and certified play surfaces.',
      specs: [
        'Impact-Absorbing Rubberized Flooring',
        'Native Indigenous Shade Trees & Bio-Swales',
        'Dedicated Pet Hydration & Walking Stations',
        'Perimeter Fencing & Direct CCTV Surveillance',
      ],
      order: 6,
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
    return JSON.parse(raw);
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
