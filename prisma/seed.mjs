import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Salford database seeding...');

  // 1. Seed Default Administrator
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@salfordcooperative.com';
  const rawPassword = process.env.ADMIN_PASSWORD || 'Salford@2026!';
  const hashedPassword = await bcrypt.hash(rawPassword, 10);

  const admin = await prisma.adminUser.upsert({
    where: { email: adminEmail.toLowerCase() },
    update: {
      password: hashedPassword,
      name: 'Salford Administrator',
      role: 'ADMIN',
    },
    create: {
      email: adminEmail.toLowerCase(),
      password: hashedPassword,
      name: 'Salford Administrator',
      role: 'ADMIN',
    },
  });
  console.log(`✅ Administrator ready: ${admin.email}`);

  // 2. Seed Executive Leadership Team
  const teamMembers = [
    {
      id: '01',
      name: 'Sushanthlal Krishnan',
      roleTitle: 'Chairman',
      organization: 'Salford Multi-State Cooperative Society Limited',
      bio: 'Cooperative leader and consumer rights advocate committed to creating sustainable economic and social impact through accountable governance, cooperative housing, and community enterprise.',
      malayalamBio: 'സുതാര്യമായ ഭരണനിർവ്വഹണം, സഹകരണ ഭവന നിർമ്മാണം, സാമൂഹിക സംരംഭങ്ങൾ എന്നിവയിലൂടെ സുസ്ഥിര സാമ്പത്തിക-സാമൂഹിക പുരോഗതി ലക്ഷ്യമിടുന്ന സഹകരണ പ്രവർത്തകനും ഉപഭോക്തൃ അവകാശ സംരക്ഷകനും.',
      image: '/assets/team_founder_bw.jpg',
      order: 1,
      category: 'LEADERSHIP',
    },
    {
      id: '02',
      name: 'Dr. K U Shaji Sharma',
      roleTitle: 'Director & National Business Development Officer',
      organization: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
      bio: 'Accomplished leader in corporate compliance, business motivation, and social enterprise, directing national business development, regulatory compliance, and institutional growth.',
      malayalamBio: 'കോർപ്പറേറ്റ് നിയമാനുസൃത നിർവ്വഹണം, ബിസിനസ് മോട്ടിവേഷൻ, സോഷ്യൽ എന്റർപ്രൈസ് രംഗങ്ങളിലെ പ്രഗത്ഭനായ നേതാവ്. ദേശീയ തലത്തിലുള്ള ബിസിനസ് വികസനത്തിനും വളർച്ചയ്ക്കും നേതൃത്വം നൽകുന്നു.',
      image: '/assets/team_shaji_sharma.jpg',
      order: 2,
      isHidden: true,
      category: 'LEADERSHIP',
    },
    {
      id: '03',
      name: 'Ajayakumar Meenoth',
      roleTitle: 'Chief Executive Officer',
      organization: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
      bio: 'Retired senior government official and former District Planning Officer, leading executive administration, regional development, and strategic infrastructure planning.',
      malayalamBio: 'കേരള സർക്കാരിന്റെ മുൻ ജില്ലാ പ്ലാനിംഗ് ഓഫീസറും മുതിർന്ന ഭരണാധികാരിയും. എക്സിക്യൂട്ടീവ് ഭരണനിർവ്വഹണം, മേഖലാ വികസനം, അടിസ്ഥാന സൗകര്യങ്ങളുടെ ആസൂത്രണം എന്നിവയ്ക്ക് നേതൃത്വം നൽകുന്നു.',
      image: '/assets/team_ajayakumar_meenoth.jpg',
      order: 3,
      category: 'LEADERSHIP',
    },
    {
      id: '04',
      name: 'Sudheena Vinod',
      roleTitle: 'Director and Women Entrepreneur',
      organization: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
      bio: 'Accomplished entrepreneur and board director directing women entrepreneurship, social enterprise initiatives, and cooperative empowerment programs.',
      malayalamBio: 'വനിതാ സംരംഭകത്വ വികസനം, സോഷ്യൽ എന്റർപ്രൈസ് സംരംഭങ്ങൾ, സഹകരണ ശാക്തീകരണ പദ്ധതികൾ എന്നിവയ്ക്ക് നേതൃത്വം നൽകുന്ന പ്രമുഖ സംരംഭകയും ബോർഡ് ഡയറക്ടറും.',
      image: '/assets/team_sudheena_vinod_board.jpg',
      order: 4,
      category: 'LEADERSHIP',
    },
    {
      id: '05',
      name: 'Soudha Basheer',
      roleTitle: 'Director - Coordination',
      organization: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
      bio: 'Dedicated cooperative director spearheading inter-departmental coordination, stakeholder liaison, member welfare synchronization, and seamless execution across regional initiatives.',
      malayalamBio: 'സൊസൈറ്റിയുടെ വിവിധ വിഭാഗങ്ങളുടെ ഏകോപനം, അംഗക്ഷേമ പ്രവർത്തനങ്ങൾ, പദ്ധതി നിർവ്വഹണ മേൽനോട്ടം എന്നിവയ്ക്ക് നേതൃത്വം നൽകുന്ന ബോർഡ് ഡയറക്ടർ.',
      image: '/assets/team_soudha_basheer_hijab.jpg',
      order: 5,
      category: 'LEADERSHIP',
    },
    {
      id: '06',
      name: 'Suresh Kumar',
      roleTitle: 'Director - Administration',
      organization: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
      bio: 'Experienced administrative director overseeing institutional operations, statutory compliance workflows, human resource governance, and organizational efficiency across cooperative divisions.',
      malayalamBio: 'സൊസൈറ്റിയുടെ ഭരണപരമായ പ്രവർത്തനങ്ങൾ, സ്ഥാപനതല ഏകോപനം, വിഭവ വിനിയോഗം, ദൈനംദിന ഭരണനിർവ്വഹണ മികവ് എന്നിവയ്ക്ക് നേതൃത്വം നൽകുന്ന ബോർഡ് ഡയറക്ടർ.',
      image: '/assets/team_suresh_kumar_v3.jpg',
      order: 6,
      category: 'LEADERSHIP',
    },
  ];

  for (const member of teamMembers) {
    await prisma.teamMember.upsert({
      where: { id: member.id },
      update: member,
      create: member,
    });
  }
  console.log(`✅ Seeded ${teamMembers.length} executive leaders.`);

  // 3. Seed Projects
  const projects = [
    {
      id: '01',
      title: 'Capsule Modular Pod',
      subtitle: 'Precision Galvanized Steel • 30–60 Days',
      categoryTag: 'Modular Homes • Factory Build',
      description: 'Robotic factory-calibrated structural steel capsule pod. Precision climate-controlled prefabrication delivering luxury panoramic living with zero on-site construction waste.',
      image: '/assets/salford_smart_modular_home.jpg',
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
      subtitle: 'Standardized Transit Boulevard • NH-66',
      categoryTag: 'Highway City • 4-Acre Campus',
      description: '4-acre standardized highway wayside campus on Kerala NH-66 corridor. Designed for passenger renewal with illuminated boulevards, family recreation, and 24/7 security.',
      image: '/assets/twilight_campus.jpg',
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
      subtitle: 'Ultra-Fast Multi-Bay Charging • Liquid Cooled',
      categoryTag: 'Highway City • Clean Energy',
      description: 'High-voltage DC fast charging hubs capable of powering commercial haulers and passenger EVs from 10% to 80% in under 18 minutes, reserved seamlessly via NexMile app.',
      image: '/assets/ev_charging_hub.jpg',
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
      subtitle: 'Acoustic Isolation • Gigabit Fiber',
      categoryTag: 'Highway City • Business Hub',
      description: 'Soundproofed meeting cubicles, digital nomad workstations, and conference facilities built for executive travelers managing enterprise business on the road.',
      image: '/assets/meeting_room.jpg',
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
      title: 'Rest Suites & Snooze Pods',
      subtitle: 'Driver Rejuvenation • Zero Fatigue',
      categoryTag: 'Highway City • Overnight Rest',
      description: 'Air-conditioned private sleep capsules, premium sound-dampened family suites, and transit dormitories designed to eliminate highway fatigue and restore alertness.',
      image: '/assets/salford_dormitory_interior.jpg',
      specs: [
        'Individual Climate & Ambient Lighting Control',
        'Hospital-Grade HEPA Air Filtration',
        'Flexible 2-Hour to Overnight Booking Slots',
        'Luggage Lockers & Rest Linen Sanitization',
      ],
      order: 5,
      isFeatured: true,
    },
    {
      id: '06',
      title: 'Aviation Vertiport',
      subtitle: 'eVTOL & Air Ambulance Landing Pad • Rooftop',
      categoryTag: 'Highway City • Drone & Aviation',
      description: 'Engineered rooftop helipad and autonomous drone vertiport enabling rapid medical transit, organ logistics, and next-generation regional air taxi connections.',
      image: '/assets/salford_helipad.jpg',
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
      subtitle: 'Touchless Hygiene • Luxury Dressing Suites',
      categoryTag: 'Highway City • Sanitation Standards',
      description: 'Hospital-grade contactless sanitation suites, dedicated baby-care stations, shower booths, and barrier-free universal access exceeding international airport standards.',
      image: '/assets/salford_modern_washroom.jpg',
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
      subtitle: 'Open Green Spaces • Safe Play Enclosures',
      categoryTag: 'Highway City • Recreation & Dining',
      description: 'Landscaped outdoor zones, age-appropriate children playgrounds, pet relief lawns, and shaded walking paths integrated directly with Malabar heritage dining pavilions.',
      image: '/assets/salford_kids_play_area.jpg',
      specs: [
        'Impact-Absorbing Rubberized Flooring',
        'Safe Fenced Enclosures with Shaded Canopy',
        'Adjoining Open-Air Food Court Boulevards',
        'Native Kerala Flora Landscaping',
      ],
      order: 8,
      isFeatured: true,
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { id: project.id },
      update: project,
      create: project,
    });
  }
  console.log(`✅ Seeded ${projects.length} architectural projects.`);

  // 4. Seed Facts
  const facts = [
    { id: '01', number: '350kW', title: 'Ultra-Fast EV Supergrid', order: 1, isPrimary: true },
    { id: '02', number: '4.0-Acre', title: 'Standardized Footprint', order: 2, isPrimary: true },
    { id: '03', number: '30-60 Days', title: 'Factory Modular Turnaround', order: 3, isPrimary: true },
    { id: '04', number: '80%', title: 'Women Technical Workforce', order: 4, isPrimary: true },
  ];

  for (const fact of facts) {
    await prisma.fact.upsert({
      where: { id: fact.id },
      update: fact,
      create: fact,
    });
  }
  console.log(`✅ Seeded ${facts.length} core facts.`);

  console.log('✨ Database seeding complete successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
