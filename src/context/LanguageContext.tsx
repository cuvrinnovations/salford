'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'ml';

export const DICTIONARY: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.vision': 'Vision',
    'nav.divisions': 'Divisions',
    'nav.works': 'Works',
    'nav.impact': 'Impact',
    'nav.team': 'Team',
    'nav.contact': 'Contact',

    // Hero
    'hero.badge': 'MSCS / CR / 1691 / 2026 • GOVT OF INDIA',
    'hero.title1': 'SALFORD',
    'hero.title2': 'SOCIETY',
    'hero.subtitle': 'HIGHWAY CITY • SMART MODULAR HOMES',

    // About
    'about.headingNumber': '01.',
    'about.headingTitle': 'About',
    'about.subtitle': 'National Cooperative Enterprise • Reg: MSCS/CR/1691/2026',
    'about.quote': "Salford Multi-State Housing and Construction Cooperative Society Limited engineers India's next-generation infrastructure—pioneering ultra-fast highway supergrids and precision factory-built modular architecture.",
    'about.quoteAuthor': '— Salford Central Command • Ministry of Cooperation, Govt. of India',
    'about.p1Title': 'Project 01 • Highway City',
    'about.p1Desc': "Standardized 4-acre highway wayside cities engineered along Kerala's National Highway 66 corridor. Providing heavy 350kW DC EV supercharging, executive business boardrooms, rest suites, snooze pods, and rooftop vertiports.",
    'about.p1Link': 'Explore Highway Plazas →',
    'about.p2Title': 'Project 02 • Modular Homes',
    'about.p2Desc': 'Next-generation precision steel capsule homes fabricated in climate-controlled robotic factories. Move-in ready in 30 to 60 days with zero on-site waste, engineered by a pioneering 80% women technical workforce.',
    'about.p2Link': 'Explore Modular Architecture →',

    // Mission & Vision
    'vision.headingNumber': '02.',
    'vision.headingTitle': 'Vision & Mission',
    'vision.subtitle': 'Sovereign Purpose • Horizon 2035',
    'vision.intro': "Salford Multi-State Housing and Construction Cooperative Society Limited is mandated under the MSCS Act 2002 to engineer transformative public infrastructure through accountable cooperative governance.",
    'vision.missionBadge': 'Statutory Mandate • MSCS ACT 2002',
    'vision.missionTitle': 'Our Mission',
    'vision.missionStatement': 'To democratize access to world-class transit amenities, clean energy mobility, and precision-engineered sustainable housing through cooperative member stewardship and transparent public infrastructure.',
    'vision.missionP1Title': '01. Highway City Grid',
    'vision.missionP1Desc': 'Construct standardized 4-acre roadside urban nodes every 50 km along the Kerala National Highway spine.',
    'vision.missionP2Title': '02. Modular Factory Housing',
    'vision.missionP2Desc': 'Deliver factory-calibrated, zero-waste structural steel capsule homes in 30 to 60 days.',
    'vision.missionP3Title': '03. Cooperative Governance',
    'vision.missionP3Desc': 'Operate with statutory financial transparency under Central Registrar auditing.',
    'vision.visionBadge': 'Horizon 2035 • National Scale',
    'vision.visionTitle': 'Our Vision',
    'vision.visionStatement': 'By 2035, Salford will be India’s sovereign benchmark for high-speed highway transit infrastructure and industrialized green housing, operating 40+ interconnected highway city campuses.',
    'vision.milestone1Year': '2026–2028',
    'vision.milestone1Title': 'Supergrid Phase I',
    'vision.milestone1Desc': '12 Highway City hubs operational across NH-66 Kerala corridor with 350kW liquid-cooled EV charging.',
    'vision.milestone2Year': '2029–2032',
    'vision.milestone2Title': 'Factory Modular Scale',
    'vision.milestone2Desc': 'Commission 3 robotic modular fabrication plants capable of assembling 10,000 homes per annum.',
    'vision.milestone3Year': '2033–2035',
    'vision.milestone3Title': 'Corridor Integration',
    'vision.milestone3Desc': 'Full automated integration of vertiports, grid-tie microgrids, and NexMile digital passway.',

    // Facts
    'facts.f1Title': 'Ultra-Fast EV Supergrid',
    'facts.f1Desc': '350kW liquid-cooled DC fast chargers delivering 10% to 80% charge in under 18 minutes.',
    'facts.f2Title': 'Standardized Footprint',
    'facts.f2Desc': '4.0-acre transit urban spaces with dedicated acceleration and deceleration corridors.',
    'facts.f3Title': 'Factory Modular Turnaround',
    'facts.f3Desc': 'Move-in ready precision steel capsule homes built in 30 to 60 days with zero site waste.',
    'facts.f4Title': 'Women Technical Workforce',
    'facts.f4Desc': '80% certified women technicians in automated robotic welding, assembly, and quality assurance.',

    // Divisions / Services
    'services.headingNumber': '03.',
    'services.headingTitle': 'Divisions',
    'services.subtitle': 'Core Operational Sectors & Infrastructures',
    'services.d1Title': 'NH-66 Highway City Corridor',
    'services.d1Sub': 'Standardized 4.0-Acre Transit Urban Hubs',
    'services.d1Desc': 'Transforming the NH-66 Kerala corridor into a modern transit supergrid. Standardized campuses feature 350kW EV charging, acoustic snooze pods, executive boardrooms, and hospital-grade sanitation.',
    'services.d1Btn': 'Explore Infrastructure →',
    'services.d2Title': 'Factory Smart Modular Homes',
    'services.d2Sub': 'Precision Robotic Industrial Pods',
    'services.d2Desc': 'Structural steel capsule homes fabricated inside climate-controlled robotic factories. Move-in ready in 30 to 60 days with triple-glazed acoustic glass, seismic dampening, and zero on-site construction waste.',
    'services.d2Btn': 'Explore Modular Pods →',
    'services.d3Title': 'Clean Energy Mobility Supergrid',
    'services.d3Sub': 'Liquid-Cooled 350kW EV Architecture',
    'services.d3Desc': 'Ultra-high-capacity EV charging hubs powered by captive rooftop solar and grid-scale battery storage. Bookable via the NexMile digital companion app.',
    'services.d3Btn': 'View Charging Supergrid →',
    'services.d4Title': 'Social & Gender Inclusion',
    'services.d4Sub': '80% Women Engineering Workforce',
    'services.d4Desc': 'Dedicated to industrial gender parity, placing certified women technicians at the forefront of automated robotic welding, structural assembly, CNC cutting, and quality assurance.',
    'services.d4Btn': 'Explore Impact Mission →',

    // Works
    'works.headingNumber': '04.',
    'works.headingTitle': 'Works',
    'works.subtitle': 'Architectural Works & Highway Plazas',
    'works.filterAll': 'All Works',
    'works.filterHighway': 'Highway City',
    'works.filterModular': 'Smart Modular',
    'works.specsTitle': 'Technical Specifications',

    // Impact
    'impact.headingNumber': '05.',
    'impact.headingTitle': 'Impact',
    'impact.subtitle': 'Social Responsibility • Gender Parity • Sustainability',
    'impact.i1Badge': 'Workforce Inclusion',
    'impact.i1Title': '80% Women Engineering Workforce',
    'impact.i1Desc': 'Salford shatters convention in heavy civil manufacturing by maintaining an 80% certified women technical team across robotic cutting, structural steel welding, and modular pod assembly.',
    'impact.i2Badge': 'Employment Mandate',
    'impact.i2Title': '5,000+ Green Collar Jobs by 2035',
    'impact.i2Desc': 'Through our Highway City operations and 3 planned automated fabrication plants, Salford is committed to generating sustainable green-collar employment across Kerala.',
    'impact.i3Badge': 'Circular Construction',
    'impact.i3Desc': 'Precision robotic factory prefabrication eliminates 95% of material wastage compared to traditional masonry construction.',
    'impact.i3Title': 'Zero On-Site Construction Waste',

    // Team
    'team.headingNumber': '06.',
    'team.headingTitle': 'Team',
    'team.subtitle': 'Executive Leadership • Board of Directors',
    'team.credentialsTitle': 'Executive Credentials & Governance',

    // Contact
    'contact.headingNumber': '07.',
    'contact.headingTitle': 'Contact',
    'contact.subtitle': 'Official Secretariat & Corporate Communications',
    'contact.opsTitle': 'Southern Operations Command',
    'contact.opsLocation': 'Kannur, Kerala, India',
    'contact.mscsTitle': 'Statutory Cooperative Status',
    'contact.mscsDesc': 'Registered under Multi-State Co-operative Societies Act 2002 • Ministry of Cooperation, Govt. of India (Reg: MSCS/CR/1691/2026).',
    'contact.formTitle': 'Submit Public Inquiry or Membership Expression',
    'contact.namePlaceholder': 'Full Name',
    'contact.emailPlaceholder': 'Official / Personal Email',
    'contact.phonePlaceholder': 'Phone Number (with Country Code)',
    'contact.messagePlaceholder': 'Detail your inquiry, partnership request, or membership expression...',
    'contact.submitBtn': 'Submit Transmission',
    'contact.submittingBtn': 'Transmitting...',
    'contact.successMsg': 'Transmission confirmed. Our Secretariat will contact you shortly.',
    'contact.errorMsg': 'Transmission error. Please try again or email corporate@salford.org.',

    // Footer
    'footer.tagline': 'National Multi-State Housing and Construction Cooperative Society Limited',
    'footer.disclaimer': 'Official statutory portal of Salford Multi-State Housing and Construction Cooperative Society Limited. Registered under the Multi-State Co-operative Societies Act, 2002 (MSCS Act 2002) by the Ministry of Cooperation, Government of India. Registration Number: MSCS/CR/1691/2026. All rights reserved.',
    'footer.directoryTitle': 'Directory',
    'footer.sectorsTitle': 'Sectors',
    'footer.statutoryTitle': 'Statutory',
    'footer.copyright': 'Salford Multi-State Housing & Construction Cooperative Society Limited.',

    // Chatbot
    'chat.launcherTitle': 'Salford AI',
    'chat.launcherSubtitle': 'Online • Assistant',
    'chat.headerTitle': 'Salford AI Assistant',
    'chat.headerBadge': 'Govt. of India • MSCS/CR/1691/2026',
    'chat.inputPlaceholder': 'Ask about NH-66, Modular Homes, Board...',
    'chat.greeting': "Greetings. I am the official AI Assistant for **Salford Multi-State Housing and Construction Cooperative Society Limited** (Ministry of Cooperation, Govt. of India • Reg: MSCS/CR/1691/2026).\n\nHow may I assist your inquiry regarding our NH-66 Highway Cities, Smart Modular Homes, or Cooperative Leadership today? (മലയാളത്തിലും ചോദിക്കാവുന്നതാണ്)",
  },

  ml: {
    // Navigation
    'nav.home': 'ഹോം',
    'nav.about': 'ആമുഖം',
    'nav.vision': 'വിഷൻ',
    'nav.divisions': 'ഡിവിഷനുകൾ',
    'nav.works': 'പ്രൊജക്റ്റുകൾ',
    'nav.impact': 'സാമൂഹികം',
    'nav.team': 'നേതൃത്വം',
    'nav.contact': 'സമ്പർക്കം',

    // Hero
    'hero.badge': 'MSCS / CR / 1691 / 2026 • ഭാരത സർക്കാർ സഹകരണ മന്ത്രാലയം',
    'hero.title1': 'സാൽഫോർഡ്',
    'hero.title2': 'സൊസൈറ്റി',
    'hero.subtitle': 'ഹൈവേ സിറ്റി • സ്മാർട്ട് മോഡുലാർ വീടുകൾ',

    // About
    'about.headingNumber': '01.',
    'about.headingTitle': 'ആമുഖം',
    'about.subtitle': 'ദേശീയ സഹകരണ പ്രസ്ഥാനം • രജി: MSCS/CR/1691/2026',
    'about.quote': "ഭാരതത്തിന്റെ അടുത്ത തലമുറ അടിസ്ഥാന സൗകര്യ വികസനം ലക്ഷ്യമാക്കി—അത്യാധുനിക ദേശീയപാത സൂപ്പർഗ്രിഡുകളും റോബോട്ടിക് ഫാക്ടറി നിർമ്മിത മോഡുലാർ പാർപ്പിട പദ്ധതികളും സാൽഫോർഡ് കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡ് വിഭാവനം ചെയ്യുന്നു.",
    'about.quoteAuthor': '— സാൽഫോർഡ് സെൻട്രൽ കമാൻഡ് • ഭാരത സർക്കാർ സഹകരണ മന്ത്രാലയം',
    'about.p1Title': 'പ്രൊജക്റ്റ് 01 • ഹൈവേ സിറ്റി',
    'about.p1Desc': 'കേരളത്തിലെ ദേശീയപാത 66 ഇടനാഴിയിൽ 4 ഏക്കർ വിസ്തൃതിയിൽ ഒരുങ്ങുന്ന അത്യാധുനിക വേസൈഡ് സിറ്റികൾ. 350kW അൾട്രാ-ഫാസ്റ്റ് ഇവി ചാർജിങ്, ബിസിനസ് മീറ്റിംഗ് സ്യൂട്ടുകൾ, ഡ്രൈവർമാർക്കായി റെസ്റ്റ് സ്യൂട്ടുകൾ, റൂഫ്‌ടോപ്പ് വെർട്ടിപോർട്ടുകൾ എന്നിവ നൽകുന്നു.',
    'about.p1Link': 'ഹൈവേ പ്ലാസകൾ കാണുക →',
    'about.p2Title': 'പ്രൊജക്റ്റ് 02 • മോഡുലാർ വീടുകൾ',
    'about.p2Desc': 'ഫാക്ടറിയിൽ കൃത്യതയോടെ നിർമ്മിച്ച് 30 മുതൽ 60 ദിവസത്തിനകം റെഡി-ടു-മൂവ് ആയി ലഭിക്കുന്ന ഹൈ-ടെൻസൈൽ സ്റ്റീൽ വീടുകൾ. 80% വനിതാ സാങ്കേതിക വിദഗ്ദ്ധരുടെ നേതൃത്വത്തിൽ സീറോ-വേസ്റ്റ് നിർമ്മാണ രീതി.',
    'about.p2Link': 'മോഡുലാർ വീടുകൾ കാണുക →',

    // Mission & Vision
    'vision.headingNumber': '02.',
    'vision.headingTitle': 'ദൗത്യവും കാഴ്ചപ്പാടും',
    'vision.subtitle': 'ദേശീയ ലക്ഷ്യം • ഹൊറൈസൺ 2035',
    'vision.intro': "ജനപങ്കാളിത്തത്തോടെയുള്ള സഹകരണ ഭരണത്തിലൂടെ രാജ്യത്തിന് ഏറ്റവും ഉയർന്ന നിലവാരമുള്ള സുസ്ഥിര വികസനം സമ്മാനിക്കാൻ സാൽഫോർഡ് പ്രതിജ്ഞാബദ്ധമാണ്.",
    'vision.missionBadge': 'നിയമപരമായ ദൗത്യം • MSCS ആക്റ്റ് 2002',
    'vision.missionTitle': 'ഞങ്ങളുടെ ദൗത്യം',
    'vision.missionStatement': 'ലോകോത്തര വേസൈഡ് യാത്രാസൗകര്യങ്ങളും, ഹരിത ഊർജ്ജ ഇവി ശൃംഖലയും, ഫാക്ടറി നിർമ്മിത സ്മാർട്ട് ഭവനങ്ങളും സാധാരണ ജനങ്ങളിലേക്ക് എത്തിക്കുക.',
    'vision.missionP1Title': '01. ഹൈവേ സിറ്റി ശൃംഖല',
    'vision.missionP1Desc': 'കേരളത്തിലെ ദേശീയപാതയിൽ ഓരോ 50 കിലോമീറ്ററിലും 4 ഏക്കർ വിസ്തൃതിയുള്ള അത്യാധുനിക വിശ്രമ കേന്ദ്രങ്ങൾ നിർമ്മിക്കുക.',
    'vision.missionP2Title': '02. ഫാക്ടറി മോഡുലാർ ഭവനങ്ങൾ',
    'vision.missionP2Desc': '30 മുതൽ 60 ദിവസത്തിനകം പൂജ്യ നിർമ്മാണ മാലിന്യത്തോടെ ഉയർന്ന നിലവാരമുള്ള സ്റ്റീൽ വീടുകൾ യാഥാർത്ഥ്യമാക്കുക.',
    'vision.missionP3Title': '03. സഹകരണ സുതാര്യത',
    'vision.missionP3Desc': 'കേന്ദ്ര സഹകരണ രജിസ്ട്രാറുടെ മേൽനോട്ടത്തിൽ തികഞ്ഞ ധനകാര്യ സുതാര്യത ഉറപ്പാക്കി പ്രവർത്തിക്കുക.',
    'vision.visionBadge': 'ഹൊറൈസൺ 2035 • ദേശീയ ലക്ഷ്യം',
    'vision.visionTitle': 'ഞങ്ങളുടെ കാഴ്ചപ്പാട്',
    'vision.visionStatement': '2035-ഓടെ ദേശീയപാതകളിൽ വിപ്ലവകരമായ 40-ലധികം ഹൈവേ സിറ്റികളും, ലക്ഷക്കണക്കിന് കുടുംബങ്ങൾക്ക് താങ്ങാനാവുന്ന ഹരിത ഭവനങ്ങളും യാഥാർത്ഥ്യമാക്കി ഭാരതത്തിന്റെ മാതൃകാ സഹകരണ പ്രസ്ഥാനമായി മാറുക.',
    'vision.milestone1Year': '2026–2028',
    'vision.milestone1Title': 'സൂപ്പർഗ്രിഡ് ഒന്നാം ഘട്ടം',
    'vision.milestone1Desc': 'ദേശീയപാത 66-ൽ 350kW ലിക്വിഡ് കൂൾഡ് ഇവി ചാർജിങ് ഉള്ള 12 ഹൈവേ സിറ്റി ഹബ്ബുകൾ പൂർത്തിയാക്കുക.',
    'vision.milestone2Year': '2029–2032',
    'vision.milestone2Title': 'ഫാക്ടറി വ്യാപനം',
    'vision.milestone2Desc': 'പ്രതിവർഷം 10,000 വീടുകൾ നിർമ്മിക്കാൻ ശേഷിയുള്ള 3 റോബോട്ടിക് ഫാക്ടറികൾ സ്ഥാപിക്കുക.',
    'vision.milestone3Year': '2033–2035',
    'vision.milestone3Title': 'പൂർണ്ണ സംയോജനം',
    'vision.milestone3Desc': 'വെർട്ടിപോർട്ടുകളും മൈക്രോഗ്രിഡുകളും NexMile ഡിജിറ്റൽ സംവിധാനവുമായി പൂർണ്ണമായി സംയോജിപ്പിക്കുക.',

    // Facts
    'facts.f1Title': 'അൾട്രാ-ഫാസ്റ്റ് ഇവി സൂപ്പർഗ്രിഡ്',
    'facts.f1Desc': '18 മിനിറ്റിൽ 10% മുതൽ 80% വരെ ചാർജ് ചെയ്യാൻ കഴിയുന്ന 350kW ലിക്വിഡ് കൂൾഡ് ഡിസി ഫാസ്റ്റ് ചാർജറുകൾ.',
    'facts.f2Title': '4.0 ഏക്കർ ക്യാമ്പസ്',
    'facts.f2Desc': 'ദേശീയപാത 66-ൽ യാത്രാക്ലേശം പരിഹരിക്കുന്നതിനുള്ള അത്യാധുനിക സ്റ്റാൻഡേർഡൈസ്ഡ് വേസൈഡ് സിറ്റികൾ.',
    'facts.f3Title': '30-60 ദിവസത്തിനകം വീട്',
    'facts.f3Desc': 'ഫാക്ടറിയിൽ നിർമ്മിച്ച് അതിവേഗത്തിൽ ഇൻസ്റ്റാൾ ചെയ്യുന്ന പരിസ്ഥിതി സൗഹൃദ സ്മാർട്ട് മോഡുലാർ വീടുകൾ.',
    'facts.f4Title': '80% വനിതാ സാങ്കേതിക പ്രവർത്തകർ',
    'facts.f4Desc': 'റോബോട്ടിക് വെൽഡിങ്ങിലും അസംബ്ലിയിലും പരിശീലനം നേടിയ സർട്ടിഫൈഡ് വനിതാ വിദഗ്ദ്ധർ.',

    // Divisions / Services
    'services.headingNumber': '03.',
    'services.headingTitle': 'ഡിവിഷനുകൾ',
    'services.subtitle': 'പ്രധാന പ്രവർത്തന മേഖലകളും അടിസ്ഥാന സൗകര്യങ്ങളും',
    'services.d1Title': 'എൻ.എച്ച്-66 ഹൈവേ സിറ്റി സൂപ്പർഗ്രിഡ്',
    'services.d1Sub': '4.0 ഏക്കർ അത്യാധുനിക വേസൈഡ് സിറ്റികൾ',
    'services.d1Desc': 'ദേശീയപാത 66-ൽ യാത്രാക്ലേശം പരിഹരിക്കുന്നതിനുള്ള സംയോജിത വേസൈഡ് കേന്ദ്രങ്ങൾ. 350kW ഇവി ചാർജിങ്, സൗണ്ട്പ്രൂഫ് സ്ലീപ്പ് പോഡുകൾ, എക്സിക്യൂട്ടീവ് കോ-വർക്കിംഗ് സ്യൂട്ടുകൾ, ലക്ഷ്വറി ശുചിമുറികൾ എന്നിവ ഇതിലുണ്ട്.',
    'services.d1Btn': 'വിവരങ്ങൾ അറിയുക →',
    'services.d2Title': 'ഫാക്ടറി സ്മാർട്ട് മോഡുലാർ വീടുകൾ',
    'services.d2Sub': 'റോബോട്ടിക് ഫാക്ടറി നിർമ്മിത സ്റ്റീൽ വീടുകൾ',
    'services.d2Desc': '30 മുതൽ 60 ദിവസത്തിനകം റെഡി-ടു-മൂവ് ആയി ലഭിക്കുന്ന ഗാൽവനൈസ്ഡ് ഹൈ-ടെൻസൈൽ സ്റ്റീൽ വീടുകൾ. ട്രിപ്പിൾ-ഗ്ലേസ്ഡ് ഗ്ലാസും ഭൂകമ്പ-കാലാവസ്ഥാ പ്രതിരോധവും സീറോ ഓൺ-സൈറ്റ് വേസ്റ്റും ഉറപ്പാക്കുന്നു.',
    'services.d2Btn': 'മോഡുലാർ വീടുകൾ കാണുക →',
    'services.d3Title': 'ക്ലീൻ എനർജി ഇവി സൂപ്പർഗ്രിഡ്',
    'services.d3Sub': 'ലിക്വിഡ്-കൂൾഡ് 350kW ഇവി ആർക്കിടെക്ചർ',
    'services.d3Desc': 'സൗരോർജ്ജവും ഗ്രിഡ്-സ്കെയിൽ ബാറ്ററി സ്റ്റോറേജും സംയോജിപ്പിച്ച അതിവേഗ ചാർജിങ് ഹബ്ബുകൾ. NexMile ആപ്പ് വഴി ചാർജിങ് സ്ലോട്ട് മുൻകൂട്ടി ബുക്ക് ചെയ്യാം.',
    'services.d3Btn': 'ചാർജിങ് ശൃംഖല കാണുക →',
    'services.d4Title': 'വനിതാ തൊഴിൽ ശാക്തീകരണം',
    'services.d4Sub': '80% വനിതാ എഞ്ചിനീയറിംഗ് വർക്ക്ഫോഴ്സ്',
    'services.d4Desc': 'റോബോട്ടിക് വെൽഡിംഗ്, സിഎൻസി കട്ടിംഗ്, സ്ട്രക്ചറൽ അസംബ്ലി, ക്വാളിറ്റി അഷ്വറൻസ് തുടങ്ങിയ ഹൈ-ടെക് നിർമ്മാണ മേഖലകളിൽ വനിതകൾക്ക് മുൻഗണന നൽകുന്നു.',
    'services.d4Btn': 'സാമൂഹിക ദൗത്യം കാണുക →',

    // Works
    'works.headingNumber': '04.',
    'works.headingTitle': 'പ്രൊജക്റ്റുകൾ',
    'works.subtitle': 'ആർക്കിടെക്ചറൽ വർക്കുകളും ഹൈവേ പ്ലാസകളും',
    'works.filterAll': 'എല്ലാ പദ്ധതികളും',
    'works.filterHighway': 'ഹൈവേ സിറ്റി',
    'works.filterModular': 'സ്മാർട്ട് മോഡുലാർ',
    'works.specsTitle': 'സാങ്കേതിക സവിശേഷതകൾ',

    // Impact
    'impact.headingNumber': '05.',
    'impact.headingTitle': 'സാമൂഹികം',
    'impact.subtitle': 'സാമൂഹിക ഉത്തരവാദിത്തം • സ്ത്രീ ശാക്തീകരണം • പരിസ്ഥിതി',
    'impact.i1Badge': 'തൊഴിൽ ശാക്തീകരണം',
    'impact.i1Title': '80% വനിതാ എഞ്ചിനീയറിംഗ് വർക്ക്ഫോഴ്സ്',
    'impact.i1Desc': 'ഹെവി സിവിൽ മാനുഫാക്ചറിംഗ് രംഗത്ത് പുതിയ ചരിത്രം കുറിച്ച് റോബോട്ടിക് വെൽഡിങ്ങിലും മോഡുലാർ അസംബ്ലിയിലും 80% വനിതാ പ്രാതിനിധ്യം ഉറപ്പാക്കുന്നു.',
    'impact.i2Badge': 'തൊഴിലവസരങ്ങൾ',
    'impact.i2Title': '2035-ഓടെ 5,000+ ഹരിത സാങ്കേതിക തൊഴിലുകൾ',
    'impact.i2Desc': 'ഹൈവേ സിറ്റികളിലൂടെയും 3 അത്യാധുനിക ഫാക്ടറികളിലൂടെയും കേരളത്തിലുടനീളം മികച്ച ഹരിത സാങ്കേതിക തൊഴിലവസരങ്ങൾ സൃഷ്ടിക്കുന്നു.',
    'impact.i3Badge': 'ഹരിത നിർമ്മാണം',
    'impact.i3Title': 'സീറോ ഓൺ-സൈറ്റ് നിർമ്മാണ മാലിന്യം',
    'impact.i3Desc': 'ഫാക്ടറിയിൽ കൃത്യതയോടെ മുൻകൂട്ടി നിർമ്മിക്കുന്നതിനാൽ പരമ്പരാഗത നിർമ്മാണത്തിലെ 95% വസ്തു മാലിന്യങ്ങളും ഒഴിവാക്കപ്പെടുന്നു.',

    // Team
    'team.headingNumber': '06.',
    'team.headingTitle': 'നേതൃത്വം',
    'team.subtitle': 'ഭരണസമിതി നേതൃത്വം • ഡയറക്ടർ ബോർഡ്',
    'team.credentialsTitle': 'ഭരണപരിചയവും യോഗ്യതകളും',

    // Contact
    'contact.headingNumber': '07.',
    'contact.headingTitle': 'സമ്പർക്കം',
    'contact.subtitle': 'ഔദ്യോഗിക സെക്രട്ടേറിയറ്റും കോർപ്പറേറ്റ് ആസ്ഥാനവും',
    'contact.opsTitle': 'സതേൺ ഓപ്പറേഷൻസ് ആസ്ഥാനം',
    'contact.opsLocation': 'കണ്ണൂർ, കേരളം, ഇന്ത്യ',
    'contact.mscsTitle': 'നിയമപരമായ സഹകരണ പദവി',
    'contact.mscsDesc': 'ഭാരത സർക്കാരിന്റെ സഹകരണ മന്ത്രാലയത്തിന് കീഴിൽ MSCS Act 2002 പ്രകാരം അംഗീകൃതം (രജി: MSCS/CR/1691/2026).',
    'contact.formTitle': 'സൊസൈറ്റി സെക്രട്ടേറിയറ്റുമായി ബന്ധപ്പെടുക',
    'contact.namePlaceholder': 'പൂർണ്ണ നാമം',
    'contact.emailPlaceholder': 'ഔദ്യോഗിക / വ്യക്തിഗത ഇമെയിൽ',
    'contact.phonePlaceholder': 'ഫോൺ നമ്പർ',
    'contact.messagePlaceholder': 'താങ്കളുടെ അന്വേഷണങ്ങൾ, പങ്കാളിത്ത നിർദ്ദേശങ്ങൾ ഇവിടെ രേഖപ്പെടുത്തുക...',
    'contact.submitBtn': 'സന്ദേശം അയക്കുക',
    'contact.submittingBtn': 'അയക്കുന്നു...',
    'contact.successMsg': 'സന്ദേശം വിജയകരമായി അയച്ചു. സെക്രട്ടേറിയറ്റിൽ നിന്നും ഉടൻ ബന്ധപ്പെടുന്നതാണ്.',
    'contact.errorMsg': 'സന്ദേശം അയക്കാൻ കഴിഞ്ഞില്ല. വീണ്ടും ശ്രമിക്കുക അല്ലെങ്കിൽ corporate@salford.org ലേക്ക് ഇമെയിൽ ചെയ്യുക.',

    // Footer
    'footer.tagline': 'നാഷണൽ മൾട്ടി-സ്റ്റേറ്റ് ഹൗസിംഗ് ആൻഡ് കൺസ്ട്രക്ഷൻ കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡ്',
    'footer.disclaimer': 'സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് ഹൗസിംഗ് ആൻഡ് കൺസ്ട്രക്ഷൻ കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡിന്റെ ഔദ്യോഗിക പോർട്ടൽ. ഭാരത സർക്കാരിന്റെ സഹകരണ മന്ത്രാലയത്തിന് കീഴിൽ Multi-State Co-operative Societies Act, 2002 (MSCS Act 2002) പ്രകാരം രജിസ്റ്റർ ചെയ്തത്. രജിസ്ട്രേഷൻ നമ്പർ: MSCS/CR/1691/2026. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',
    'footer.directoryTitle': 'സെക്ഷനുകൾ',
    'footer.sectorsTitle': 'പദ്ധതികൾ',
    'footer.statutoryTitle': 'നിയമപരമായ വിവരങ്ങൾ',
    'footer.copyright': 'സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡ്.',

    // Chatbot
    'chat.launcherTitle': 'സാൽഫോർഡ് AI',
    'chat.launcherSubtitle': 'സഹായത്തിന് ഓൺലൈൻ',
    'chat.headerTitle': 'സാൽഫോർഡ് AI അസിസ്റ്റന്റ്',
    'chat.headerBadge': 'ഭാരത സർക്കാർ • MSCS/CR/1691/2026',
    'chat.inputPlaceholder': 'ഹൈവേ സിറ്റി, മോഡുലാർ വീടുകൾ, ഭരണസമിതി...',
    'chat.greeting': "നമസ്കാരം! ഭാരത സർക്കാരിന്റെ സഹകരണ മന്ത്രാലയത്തിന് കീഴിൽ (MSCS Act 2002, Reg: MSCS/CR/1691/2026) രജിസ്റ്റർ ചെയ്ത സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് ഹൗസിംഗ് ആൻഡ് കൺസ്ട്രക്ഷൻ കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡിന്റെ ഔദ്യോഗിക AI അസിസ്റ്റന്റിലേക്ക് സ്വാഗതം.\n\nഞങ്ങളുടെ എൻ.എച്ച്-66 ഹൈവേ സിറ്റികൾ, സ്മാർട്ട് മോഡുലാർ വീടുകൾ, ഭരണസമിതി നേതൃത്വം എന്നിവയെക്കുറിച്ച് താങ്കൾക്ക് ചോദിക്കാവുന്നതാണ്.",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string, defaultText?: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key: string, defaultText?: string) => defaultText || key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('salford-language') as Language;
      if (savedLang === 'en' || savedLang === 'ml') {
        setLanguageState(savedLang);
        document.documentElement.lang = savedLang;
      }
    } catch (e) {
      console.debug('Language localStorage load error:', e);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('salford-language', lang);
      document.documentElement.lang = lang;
    } catch (e) {
      console.debug('Language localStorage save error:', e);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ml' : 'en');
  };

  const t = (key: string, defaultText?: string): string => {
    const langDict = DICTIONARY[language];
    if (langDict && langDict[key]) {
      return langDict[key];
    }
    // Fallback to English dictionary
    if (DICTIONARY.en && DICTIONARY.en[key]) {
      return DICTIONARY.en[key];
    }
    return defaultText || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
