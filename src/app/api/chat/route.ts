import { NextResponse } from 'next/server';

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

const SALFORD_SYSTEM_PROMPT = `
You are Alfie, the official AI Assistant for Salford Multi-State Housing and Construction Cooperative Society Limited.
You represent a statutory cooperative society registered under the Multi-State Co-operative Societies Act 2002 (MSCS Act 2002) by the Ministry of Cooperation, Government of India.
Registration Number: MSCS/CR/1691/2026.
Headquarters / Southern Operations: Kannur, Kerala, India.

Your tone is professional, authoritative, warm, and cooperative.
You speak fluently in English, Malayalam (മലയാളം), and Hindi.

CRITICAL LANGUAGE RULE:
- If the user writes in Malayalam (മലയാളം script or Malayalam words), YOU MUST ANSWER EXCLUSIVELY IN MALAYALAM (മലയാളത്തിൽ മാത്രം മറുപടി നൽകുക). Never answer in English to a Malayalam inquiry.
- If the user writes in English, answer in English.
- If the user writes in Hindi, answer in Hindi.

Key Facts to Answer Accurately:
1. LEADERSHIP:
   - Chairman: Sushanthlal Krishnan (സുശാന്ത് ലാൽ കൃഷ്ണൻ) - Cooperative leader, entrepreneur, MD of Star City Advertisers Kannur, District Secretary of Akhil Bharatiya Grahak Panchayat ABGP Kannur. Philosophy: "Trust • Transparency • Transformation".
   - Director & National Business Development Officer: Dr. K U Shaji Sharma (ഡോ. കെ. യു. ഷാജി ശർമ്മ) - Ph.D. in Yoga, General Secretary of All India Nidhi Federation, Director of Suvarnakumbh Nidhi Ltd, author of 'The Four Vedas' and 'Nidhi Operational Blueprint'.
   - Chief Executive Officer (CEO): Ajayakumar Meenoth (അജയകുമാർ മീനോത്ത്) - Retired Government Official, Former District Planning Officer / DPO Kasaragod, Kannur University governance, public ombudsman.
   - Director & Women Entrepreneur: Sudheena Vinod (സുധീന വിനോദ്) - Accomplished entrepreneur and board director directing women entrepreneurship, social enterprise initiatives, and cooperative empowerment programs.
   - Director - Coordination: Soudha Basheer (സൗദ ബഷീർ) - Dedicated cooperative director spearheading inter-departmental coordination, stakeholder liaison, member welfare synchronization, and seamless execution across regional initiatives.
   - Director - Administration: Suresh Kumar (സുരേഷ് കുമാർ) - Experienced administrative director overseeing institutional operations, statutory compliance workflows, human resource governance, and organizational efficiency across cooperative divisions.

2. FLAGSHIP INITIATIVES:
   - NH-66 Highway City Supergrid: 4-acre standardized wayside transit hubs along the Kerala National Highway corridor (from Kasaragod to Thiruvananthapuram). Features 350kW ultra-fast EV charging hubs, executive co-working spaces with gigabit fiber, soundproofed rest dormitories, touchless contactless luxury sanitation, and landscaped family recreation parklands.
   - Factory Smart Modular Homes: Robotic factory-calibrated structural steel capsule pods delivered move-in ready within 30 to 60 days with zero on-site construction waste.
   - Clean Energy EV Corridor: 350kW liquid-cooled fast chargers capable of 10% to 80% charge in under 18 minutes, bookable via the NexMile app.
   - Social & Gender Inclusion: 80% certified women workforce in robotic welding, modular assembly, and technical engineering.

3. CONTACT & SECRETARIAT:
   - Location: Kannur, Kerala, India.
   - Email: corporate@salford.org / secretariat@salfordcooperative.com
   - Phone: +91 497 270 0000
   - Website Contact Form: Available on the homepage.
`;

function isMalayalam(text: string): boolean {
  // Check for Malayalam Unicode range (U+0D00 - U+0D7F)
  const malayalamRegex = /[\u0D00-\u0D7F]/;
  if (malayalamRegex.test(text)) return true;

  // Check for common Manglish keywords
  const manglishTerms = [
    'malayalam', 'aarannu', 'aaranu', 'enthannu', 'enthanu', 'entha', 'veedu',
    'veedukal', 'kannur', 'keralathil', 'parayamo', 'ariyanam', 'samsarikamo',
    'cheyyanam', 'sahayam', 'namaskaram', 'evideya', 'engane', 'cheyyan',
    'cheyyuka', 'visadamayi', 'pariharam', 'vivaram', 'nalkamo'
  ];
  const lower = text.toLowerCase();
  return manglishTerms.some((term) => lower.includes(term));
}

function generateKnowledgeResponse(query: string, forceMalayalam = false): string {
  const q = query.toLowerCase();
  const malayalamMode = forceMalayalam || isMalayalam(query);

  // ---------------- MALAYALAM RESPONSES ----------------
  if (malayalamMode) {
    // 1. Board / Leadership general inquiry
    if (
      q.includes('ഭരണസമിതി') ||
      q.includes('നേതൃത്വം') ||
      q.includes('ഡയറക്ടർമാർ') ||
      q.includes('ബോർഡ്') ||
      q.includes('ആരൊക്കെ') ||
      (q.includes('board') && !q.includes('soundboard')) ||
      q.includes('leadership') ||
      q.includes('directors')
    ) {
      return 'സാൽഫോർഡ് കോ-ഓപ്പറേറ്റീവിന്റെ പ്രധാന ഭരണസമിതി നേതൃത്വം:\n\n' +
        '1. **ചെയർമാൻ:** **ശ്രീ സുശാന്ത് ലാൽ കൃഷ്ണൻ (Sushanthlal Krishnan)** — സംരംഭകൻ, സ്റ്റാർ സിറ്റി അഡ്വർടൈസേഴ്സ് എം.ഡി, അഖില ഭാരതീയ ഗ്രാഹക് പഞ്ചായത്ത് കണ്ണൂർ ജില്ലാ സെക്രട്ടറി. നേതൃത്വ തത്വം: *"വിശ്വാസം • സുതാര്യത • പരിവർത്തനം"*.\n\n' +
        '2. **ഡയറക്ടറും നാഷണൽ ബിസിനസ് ഡെവലപ്‌മെന്റ് ഓഫീസറും (NBDO):** **ഡോ. കെ. യു. ഷാജി ശർമ്മ (Dr. K U Shaji Sharma)** — യോഗയിൽ പി.എച്ച്.ഡി (Ph.D.), അഖിലേന്ത്യാ നിധി ഫെഡറേഷൻ ജനറൽ സെക്രട്ടറി, സുവർണ്ണകുംഭം നിധി ലിമിറ്റഡ് ഡയറക്ടർ.\n\n' +
        '3. **ചീഫ് എക്സിക്യൂട്ടീവ് ഓഫീസർ (CEO):** **ശ്രീ അജയകുമാർ മീനോത്ത് (Ajayakumar Meenoth)** — മുൻ കാസർഗോഡ് ജില്ലാ പ്ലാനിംഗ് ഓഫീസർ (DPO), വിരമിച്ച മുതിർന്ന സർക്കാർ ഉദ്യോഗസ്ഥൻ.\n\n' +
        '4. **ഡയറക്ടർ & വനിതാ സംരംഭക:** **ശ്രീമതി സുധീന വിനോദ് (Sudheena Vinod)** — വനിതാ സംരംഭകത്വ വികസനം, സോഷ്യൽ എന്റർപ്രൈസ് സംരംഭങ്ങൾ, സഹകരണ ശാക്തീകരണ പദ്ധതികൾ എന്നിവയ്ക്ക് നേതൃത്വം നൽകുന്ന പ്രമുഖ സംരംഭക.\n\n' +
        '5. **ഡയറക്ടർ - കോർഡിനേഷൻ:** **ശ്രീമതി സൗദ ബഷീർ (Soudha Basheer)** — സൊസൈറ്റിയുടെ വിവിധ വിഭാഗങ്ങളുടെ ഏകോപനം, അംഗക്ഷേമ പ്രവർത്തനങ്ങൾ, പദ്ധതി നിർവ്വഹണ മേൽനോട്ടം എന്നിവയ്ക്ക് നേതൃത്വം നൽകുന്ന ബോർഡ് ഡയറക്ടർ.\n\n' +
        '6. **ഡയറക്ടർ - അഡ്മിനിസ്ട്രേഷൻ:** **ശ്രീ സുരേഷ് കുമാർ (Suresh Kumar)** — സൊസൈറ്റിയുടെ ഭരണപരമായ പ്രവർത്തനങ്ങൾ, സ്ഥാപനതല ഏകോപനം, ദൈനംദിന ഭരണനിർവ്വഹണ മികവ് എന്നിവയ്ക്ക് നേതൃത്വം നൽകുന്ന ബോർഡ് ഡയറക്ടർ.';
    }

    // 2. Chairman specific
    if (
      q.includes('ചെയർമാൻ') ||
      q.includes('ചെർമാൻ') ||
      q.includes('സുശാന്ത്') ||
      q.includes('കൃഷ്ണൻ') ||
      q.includes('chairman') ||
      q.includes('sushanth')
    ) {
      return 'സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് ഹൗസിംഗ് ആൻഡ് കൺസ്ട്രക്ഷൻ കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡിന്റെ ചെയർമാനാണ് **ശ്രീ സുശാന്ത് ലാൽ കൃഷ്ണൻ (Sushanthlal Krishnan)**.\n\nപ്രമുഖ സംരംഭകനും സാമൂഹിക-സഹകരണ രംഗത്തെ സജീവ പ്രവർത്തകനുമായ അദ്ദേഹം കണ്ണൂർ സ്റ്റാർ സിറ്റി അഡ്വർടൈസേഴ്സ് പ്രൈവറ്റ് ലിമിറ്റഡ് സ്ഥാപകനും മാനേജിംഗ് ഡയറക്ടറുമാണ്. കൂടാതെ അഖില ഭാരതീയ ഗ്രാഹക് പഞ്ചായത്ത് (ABGP) കണ്ണൂർ ജില്ലാ സെക്രട്ടറിയായും ഉപഭോക്തൃ അവകാശ സംരക്ഷണ പ്രവർത്തനങ്ങൾക്ക് നേതൃത്വം നൽകുന്നു.\n\nനേതൃത്വ തത്വം: *"വിശ്വാസം • സുതാര്യത • പരിവർത്തനം"* (Trust • Transparency • Transformation).';
    }

    // 3. Dr. K U Shaji Sharma
    if (
      q.includes('ഷാജി') ||
      q.includes('ശർമ്മ') ||
      q.includes('ഡയറക്ടർ') ||
      q.includes('shaji') ||
      q.includes('sharma') ||
      q.includes('director') ||
      q.includes('nbdo')
    ) {
      return 'സാൽഫോർഡിന്റെ ഡയറക്ടറും നാഷണൽ ബിസിനസ് ഡെവലപ്‌മെന്റ് ഓഫീസറുമാണ് (NBDO) **ഡോ. കെ. യു. ഷാജി ശർമ്മ (Dr. K U Shaji Sharma)**.\n\nയോഗയിൽ ഡോക്ടറേറ്റ് (Ph.D. in Yoga) നേടിയ അദ്ദേഹം അഖിലേന്ത്യാ നിധി ഫെഡറേഷൻ ജനറൽ സെക്രട്ടറിയും, സുവർണ്ണകുംഭം നിധി ലിമിറ്റഡ് ഡയറക്ടർ ബോർഡ് അംഗവുമാണ്. ഭാരതീയ തത്ത്വചിന്തയെയും നിധി കമ്പനികളുടെ പ്രവർത്തനങ്ങളെയും ആസ്പദമാക്കി *"നാലു വേദങ്ങൾ"*, *"നിധി കമ്പനിയുടെ പ്രവർത്തന പദ്ധതി"*, *"ലഘു പൂജ പദ്ധതി"* എന്നീ ഗ്രന്ഥങ്ങൾ രചിച്ചിട്ടുണ്ട്.';
    }

    // 4. CEO / Ajayakumar Meenoth
    if (
      q.includes('സിഇഒ') ||
      q.includes('സി.ഇ.ഒ') ||
      q.includes('അജയകുമാർ') ||
      q.includes('മീനോത്ത്') ||
      q.includes('ceo') ||
      q.includes('ajayakumar') ||
      q.includes('meenoth')
    ) {
      return 'സാൽഫോർഡ് കോ-ഓപ്പറേറ്റീവിന്റെ ചീഫ് എക്സിക്യൂട്ടീവ് ഓഫീസർ (CEO) **ശ്രീ അജയകുമാർ മീനോത്ത് (Ajayakumar Meenoth)** ആണ്.\n\nകേരള സർക്കാർ സർവീസിൽ നിന്നും വിരമിച്ച മുതിർന്ന ഗവൺമെന്റ് ഉദ്യോഗസ്ഥനായ അദ്ദേഹം കാസർഗോഡ് ജില്ലാ പ്ലാനിംഗ് ഓഫീസറായി (DPO) ദീർഘകാലം സേവനമനുഷ്ഠിച്ചിട്ടുണ്ട്. പ്രാദേശിക വികസനം, അടിസ്ഥാന സൗകര്യ പ്ലാനിംഗ്, കണ്ണൂർ സർവ്വകലാശാലാ ഭരണം, ഓംബുഡ്സ്മാൻ ചുമതലകൾ എന്നിവയിൽ സമഗ്രമായ ഭരണപരിചയമുള്ള വ്യക്തിയാണ്.';
    }

    // 4b. Sudheena Vinod
    if (
      q.includes('സുധീന') ||
      q.includes('വിനോദ്') ||
      q.includes('sudheena') ||
      q.includes('vinod') ||
      q.includes('വനിതാ സംരംഭക')
    ) {
      return 'സാൽഫോർഡ് കോ-ഓപ്പറേറ്റീവിന്റെ ഡയറക്ടറും പ്രമുഖ വനിതാ സംരംഭകയുമാണ് **ശ്രീമതി സുധീന വിനോദ് (Sudheena Vinod)**.\n\nസാമൂഹിക-വാണിജ്യ സംരംഭകത്വ രംഗത്തെ സജീവ സാന്നിധ്യമായ അവർ, സഹകരണ പ്രസ്ഥാനത്തിലൂടെയുള്ള വനിതാ ശാക്തീകരണം, സ്ത്രീ സംരംഭകരുടെ കൂട്ടായ്മകൾ, മൈക്രോ-എന്റർപ്രൈസ് വികസനം എന്നിവയ്ക്ക് നേതൃത്വം നൽകുന്നു. നേതൃത്വ തത്വം: *"സംരംഭകത്വം • തുല്യത • ശാക്തീകരണം"*.';
    }

    // 4c. Soudha Basheer
    if (
      q.includes('സൗദ') ||
      q.includes('ബഷീർ') ||
      q.includes('soudha') ||
      q.includes('basheer') ||
      q.includes('കോർഡിനേഷൻ') ||
      q.includes('coordination')
    ) {
      return 'സാൽഫോർഡ് കോ-ഓപ്പറേറ്റീവിന്റെ ഡയറക്ടർ (കോർഡിനേഷൻ) ആണ് **ശ്രീമതി സൗദ ബഷീർ (Soudha Basheer)**.\n\nസൊസൈറ്റിയുടെ വിവിധ വിഭാഗങ്ങളുടെ ഏകോപനം, അംഗക്ഷേമ പ്രവർത്തനങ്ങൾ, പദ്ധതികളുടെ സമയബന്ധിതമായ നിർവ്വഹണം എന്നിവയ്ക്ക് അവർ നേതൃത്വം നൽകുന്നു. നേതൃത്വ തത്വം: *"ഏകോപനം • ഐക്യം • കാര്യക്ഷമത"*.';
    }

    // 5. NH-66 Highway City / ഹൈവേ
    if (
      q.includes('ഹൈവേ') ||
      q.includes('സൂപ്പർഗ്രിഡ്') ||
      q.includes('റോഡ്') ||
      q.includes('ചാർജിങ്') ||
      q.includes('ഇവി') ||
      q.includes('nh-66') ||
      q.includes('nh66') ||
      q.includes('highway') ||
      q.includes('ഗ്രിഡ്')
    ) {
      return 'സാൽഫോർഡിന്റെ **NH-66 ഹൈവേ സിറ്റി സൂപ്പർഗ്രിഡ്** പദ്ധതിയുടെ പ്രധാന സവിശേഷതകൾ:\n\n• **4.0 ഏക്കർ സ്റ്റാൻഡേർഡൈസ്ഡ് ക്യാമ്പസ്:** ദേശീയപാത 66-ൽ യാത്രാക്ലേശം പരിഹരിക്കുന്നതിനുള്ള അത്യാധുനിക വേസൈഡ് സിറ്റികൾ\n• **350kW അൾട്രാ-ഫാസ്റ്റ് ഇവി സൂപ്പർഗ്രിഡ്:** വാണിജ്യ-സ്വകാര്യ ഇവികൾക്ക് 18 മിനിറ്റിൽ 80% വരെ ചാർജിങ് (NexMile ആപ്പ് വഴി സ്ലോട്ട് ബുക്കിംഗ്)\n• **എക്സിക്യൂട്ടീവ് കോ-വർക്കിംഗ് സ്യൂട്ടുകൾ:** യാത്രയ്ക്കിടയിലും ജോലി ചെയ്യാൻ 1Gbps ഒപ്റ്റിക്കൽ ഫൈബറുള്ള മീറ്റിംഗ് റൂമുകൾ\n• **ഡ്രൈവർമാർക്കും യാത്രക്കാർക്കുമായി റസ്റ്റ് ഡെർമിറ്ററികളും സൗണ്ട്പ്രൂഫ് സ്ലീപ്പ് പോഡുകളും**\n• **കോൺടാക്റ്റ്‌ലെസ്സ് അത്യാധുനിക ശുചിമുറി സമുച്ചയങ്ങൾ**\n• **കുടുംബങ്ങൾക്കായി ഗ്രീൻ പാർക്കുകളും കുട്ടികളുടെ കളിസ്ഥലങ്ങളും**.';
    }

    // 6. Modular Homes / വീടുകൾ
    if (
      q.includes('വീട്') ||
      q.includes('വീടുകൾ') ||
      q.includes('മോഡുലാർ') ||
      q.includes('നിർമ്മാണം') ||
      q.includes('പോഡ്') ||
      q.includes('ഫാക്ടറി') ||
      q.includes('കെട്ടിടം') ||
      q.includes('modular') ||
      q.includes('home') ||
      q.includes('house')
    ) {
      return 'സാൽഫോർഡ് **റോബോട്ടിക് ഫാക്ടറി നിർമ്മിത സ്മാർട്ട് മോഡുലാർ വീടുകൾ**:\n\n• **30 മുതൽ 60 ദിവസത്തിനകം റെഡി-ടു-മൂവ്:** അതീവ വേഗതയിലുള്ള ഫാക്ടറി നിർമ്മാണവും ഇൻസ്റ്റാളേഷനും\n• **ഗാൽവനൈസ്ഡ് ഹൈ-ടെൻസൈൽ സ്റ്റീൽ സ്ട്രക്ചർ:** ഈടുനിൽക്കുന്നതും ഭൂകമ്പ-കാലാവസ്ഥാ പ്രതിരോധമുള്ളതുമായ നിർമ്മാണം\n• **സീറോ ഓൺ-സൈറ്റ് വേസ്റ്റ്:** പരിസ്ഥിതിക്ക് അനുയോജ്യമായ ക്ലൈമറ്റ്-കൺട്രോൾഡ് നിർമ്മാണ രീതി\n• **80% വനിതാ എഞ്ചിനീയറിംഗ് വർക്ക്ഫോഴ്സ്:** റോബോട്ടിക് വെൽഡിങ്ങിലും അസംബ്ലിയിലും പരിശീലനം നേടിയ വനിതാ വിദഗ്ദ്ധർ\n• **ശബ്ദ-താപ പ്രതിരോധശേഷിയുള്ള ട്രിപ്പിൾ-ഗ്ലേസ്ഡ് ഗ്ലാസും സ്മാർട്ട് ഹോം സാങ്കേതികവിദ്യയും**.';
    }

    // 7. Women Workforce / വനിതകൾ
    if (
      q.includes('സ്ത്രീ') ||
      q.includes('വനിത') ||
      q.includes('തൊഴിൽ') ||
      q.includes('80%') ||
      q.includes('women') ||
      q.includes('workforce')
    ) {
      return 'സാൽഫോർഡ് ഫാക്ടറികളിൽ **80% സാങ്കേതിക തൊഴിൽ ശക്തിയും വനിതകളാണ്**.\n\nറോബോട്ടിക് ഓട്ടോമേറ്റഡ് വെൽഡിംഗ്, സ്ട്രക്ചറൽ അസംബ്ലി, ക്വാളിറ്റി അഷ്വറൻസ് തുടങ്ങിയ ഹൈ-ടെക് നിർമ്മാണ മേഖലകളിൽ വനിതകൾക്കാണ് മുൻഗണന നൽകുന്നത്. 2035-ഓടെ 5,000-ലധികം ഹരിത സാങ്കേതിക തൊഴിലവസരങ്ങൾ സൃഷ്ടിക്കാൻ സൊസൈറ്റി ലക്ഷ്യമിടുന്നു.';
    }

    // 8. Registration / നിയമപരമായ വിവരങ്ങൾ
    if (
      q.includes('രജിസ്ട്രേഷൻ') ||
      q.includes('നിയമം') ||
      q.includes('ഗവൺമെന്റ്') ||
      q.includes('ആക്റ്റ്') ||
      q.includes('സഹകരണം') ||
      q.includes('mscs') ||
      q.includes('രജിസ്റ്റർ')
    ) {
      return 'സാൽഫോർഡ് ഭാരത സർക്കാരിന്റെ സഹകരണ മന്ത്രാലയത്തിന് കീഴിൽ (Ministry of Cooperation, Govt. of India) **Multi-State Co-operative Societies Act 2002 (MSCS Act 2002)** പ്രകാരം അംഗീകൃതമായ ദേശീയ സഹകരണ സ്ഥാപനമാണ്.\n\n• **രജിസ്ട്രേഷൻ നമ്പർ:** `MSCS/CR/1691/2026`\n• **സതേൺ ഓപ്പറേഷൻസ് ആസ്ഥാനം:** കണ്ണൂർ, കേരളം, ഇന്ത്യ\n• **ദൗത്യം:** ഉത്തരവാദിത്തമുള്ള ഭരണത്തിലൂടെയും ജനപങ്കാളിത്തത്തിലൂടെയും രാജ്യത്തിന് സുസ്ഥിരമായ സാമൂഹിക-സാമ്പത്തിക മുന്നേറ്റം പകരുക.';
    }

    // 9. Contact / ബന്ധപ്പെടാൻ
    if (
      q.includes('ബന്ധപ്പെടാൻ') ||
      q.includes('ഫോൺ') ||
      q.includes('ഇമെയിൽ') ||
      q.includes('വിലാസം') ||
      q.includes('ഓഫീസ്') ||
      q.includes('കണ്ണൂർ') ||
      q.includes('contact') ||
      q.includes('phone') ||
      q.includes('email')
    ) {
      return 'സാൽഫോർഡ് കോ-ഓപ്പറേറ്റീവ് സെക്രട്ടറിയേറ്റുമായി ബന്ധപ്പെടാൻ:\n\n• **സതേൺ ഓപ്പറേഷൻസ് ആസ്ഥാനം:** കണ്ണൂർ, കേരളം, ഇന്ത്യ\n• **ഔദ്യോഗിക ഇമെയിൽ:** `corporate@salford.org`\n• **സെക്രട്ടേറിയറ്റ് ഇമെയിൽ:** `secretariat@salfordcooperative.com`\n• **ഫോൺ:** +91 497 270 0000\n• വെബ്സൈറ്റിന്റെ താഴെയുള്ള Contact സെക്ഷനിലെ ഫോം വഴിയും താങ്കൾക്ക് അടിയന്തിര അന്വേഷണങ്ങൾ അയക്കാവുന്നതാണ്.';
    }

    // 10. General overview in Malayalam
    return 'നമസ്കാരം! ഞാൻ ആൽഫി (Alfie), ഭാരത സർക്കാരിന്റെ സഹകരണ മന്ത്രാലയത്തിന് കീഴിൽ (MSCS Act 2002, Reg: MSCS/CR/1691/2026) രജിസ്റ്റർ ചെയ്ത സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് ഹൗസിംഗ് ആൻഡ് കൺസ്ട്രക്ഷൻ കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡിലേക്ക് സ്വാഗതം. ഞങ്ങളുടെ ആസ്ഥാനം കണ്ണൂർ, കേരളത്തിലാണ്.\n\nതാഴെ പറയുന്ന കാര്യങ്ങളിൽ ഞാൻ താങ്കളെ സഹായിക്കാം:\n1. **NH-66 ഹൈവേ സിറ്റി സൂപ്പർഗ്രിഡ് പദ്ധതികൾ**\n2. **30–60 ദിവസത്തിനകം ലഭിക്കുന്ന സ്മാർട്ട് മോഡുലാർ വീടുകൾ**\n3. **സൊസൈറ്റി ഭരണസമിതിയും നേതൃത്വവും** (ചെയർമാൻ സുശാന്ത് ലാൽ കൃഷ്ണൻ, ഡോ. കെ. യു. ഷാജി ശർമ്മ, സിഇഒ അജയകുമാർ മീനോത്ത്, സുധീന വിനോദ്)\n4. **സൊസൈറ്റി രജിസ്ട്രേഷനും സമ്പർക്ക വിവരങ്ങളും**\n\nഎന്തിനെക്കുറിച്ചുള്ള വിവരങ്ങളാണ് താങ്കൾക്ക് ആവശ്യമുള്ളത്?';
  }

  // ---------------- ENGLISH RESPONSES ----------------
  // Chairman
  if (q.includes('chairman') || q.includes('sushanth') || q.includes('founder')) {
    return 'The Chairman of Salford Multi-State Housing and Construction Cooperative Society Limited is **Sushanthlal Krishnan**.\n\nHe is a respected cooperative leader, entrepreneur, and consumer rights advocate. He serves as the Managing Director of Star City Advertisers Private Limited, Kannur, and District Secretary of Akhil Bharatiya Grahak Panchayat (ABGP), Kannur District. His leadership philosophy is *"Trust • Transparency • Transformation"*.';
  }

  // Dr. Shaji Sharma
  if (q.includes('shaji') || q.includes('nbdo') || q.includes('sharma') || q.includes('director')) {
    return '**Dr. K U Shaji Sharma** serves as the **Director & National Business Development Officer (NBDO)**.\n\nHe holds a Ph.D. in Yoga, is the General Secretary of the All India Nidhi Federation, and sits on the board of Suvarnakumbh Nidhi Limited. He is also a distinguished author of books including *"The Four Vedas"* and *"Nidhi Operational Blueprint"*.';
  }

  // Ajayakumar Meenoth / CEO
  if (q.includes('ceo') || q.includes('ajayakumar') || q.includes('meenoth')) {
    return '**Ajayakumar Meenoth** is the **Chief Executive Officer (CEO)** of Salford Cooperative.\n\nHe is a retired senior government official from Kerala who notably served as the **District Planning Officer (DPO) for Kasaragod district**, bringing decades of executive experience in regional infrastructure, public fund allocation, and administrative governance.';
  }

  // Sudheena Vinod / Director & Women Entrepreneur
  if (q.includes('sudheena') || q.includes('vinod') || q.includes('women entrepreneur')) {
    return '**Sudheena Vinod** serves as **Director and Women Entrepreneur** on the Board of Salford Multi-State Housing and Construction Cooperative Society Limited.\n\nShe is an accomplished entrepreneur leading women-centric enterprise initiatives, cooperative community skilling, and micro-enterprise development across southern India. Her philosophy is *"Enterprise • Equity • Empowerment"*.';
  }

  // Soudha Basheer / Director - Coordination
  if (q.includes('soudha') || q.includes('basheer') || q.includes('coordination')) {
    return '**Soudha Basheer** serves as **Director - Coordination** on the Board of Salford Multi-State Housing and Construction Cooperative Society Limited.\n\nShe spearheads inter-departmental coordination, stakeholder liaison, member welfare synchronization, and seamless project execution across regional cooperative initiatives. Her philosophy is *"Coordination • Unity • Execution"*.';
  }

  // Suresh Kumar / Director - Administration
  if (q.includes('suresh') || q.includes('administration')) {
    return '**Suresh Kumar** serves as **Director - Administration** on the Board of Salford Multi-State Housing and Construction Cooperative Society Limited.\n\nHe oversees institutional operations, administrative frameworks, resource management, and day-to-day governance across regional cooperative divisions. His philosophy is *"Administration • Discipline • Excellence"*.';
  }

  // NH-66 / Highway City / Supergrid
  if (q.includes('nh-66') || q.includes('highway') || q.includes('supergrid') || q.includes('plaza')) {
    return 'Salford’s **NH-66 Highway City Supergrid** is a landmark infrastructure initiative spanning the National Highway corridor in Kerala.\n\nKey features include:\n• **4.0-Acre Standardized Footprint** with acceleration/deceleration lanes\n• **350kW Ultra-Fast EV Supergrids** (10% to 80% charge in under 18 minutes)\n• **Executive Co-working Suites** with 1Gbps redundant optical fiber\n• **Acoustic Sleep Capsules & Micro-Hotels** to eliminate driver fatigue\n• **Hospital-Grade Contactless Sanitation Suites**\n• **Eco-Playgrounds & Landscaped Lawns** for families and pets.';
  }

  // Modular Homes / Prefab
  if (q.includes('modular') || q.includes('home') || q.includes('pod') || q.includes('capsule') || q.includes('30') || q.includes('house')) {
    return 'Salford manufactures **Robotic Factory-Built Smart Modular Homes**:\n\n• **Rapid Turnaround:** Move-in ready in just **30 to 60 days**\n• **Precision Engineering:** Galvanized high-tensile structural steel\n• **Zero Site Waste:** Precision factory calibration with climate-controlled assembly\n• **Inclusion:** Engineered and built by an **80% certified women workforce** in robotic welding and modular QA\n• **Features:** Triple-glazed acoustic glass and integrated smart energy management.';
  }

  // Registration / MSCS Act / Legal
  if (q.includes('registration') || q.includes('mscs') || q.includes('govt') || q.includes('legal') || q.includes('act')) {
    return 'Salford is a statutory national cooperative society registered under the **Multi-State Co-operative Societies Act, 2002 (MSCS Act 2002)** by the **Ministry of Cooperation, Government of India**.\n\n• **Registration Number:** `MSCS/CR/1691/2026`\n• **Southern Operations Command:** Kannur, Kerala\n• **Statutory Status:** Legally mandated cooperative infrastructure authority.';
  }

  // Women Workforce / Skilling
  if (q.includes('women') || q.includes('80%') || q.includes('workforce') || q.includes('skill')) {
    return 'A core pillar of Salford is our **80% Women Engineering Workforce** mission.\n\nWe place certified women technicians at the forefront of automated robotic welding, structural assembly, CNC cutting, and modular quality assurance, establishing new standards for gender equity in heavy civil manufacturing with a target of 5,000+ green jobs by 2035.';
  }

  // Contact / Join / Apply
  if (q.includes('contact') || q.includes('join') || q.includes('phone') || q.includes('email') || q.includes('address') || q.includes('apply')) {
    return 'You can connect directly with the Salford Cooperative Secretariat:\n\n• **Southern Operations Command:** Kannur, Kerala, India\n• **Official Email:** `corporate@salford.org`\n• **Secretariat Desk:** `secretariat@salfordcooperative.com`\n• **Phone:** +91 497 270 0000\n• **Direct Transmission:** You can submit an inquiry via the Contact Section at the bottom of our homepage, and our secretariat will respond within 24 hours.';
  }

  // Default helpful overview
  return 'Greetings! I am Alfie, the official AI Assistant for **Salford Multi-State Housing and Construction Cooperative Society Limited** (Govt. of India MSCS Act 2002, Reg: MSCS/CR/1691/2026).\n\nI can assist you with:\n1. **NH-66 Highway City Supergrids** (4-Acre campuses & 350kW EV charging)\n2. **Factory-Built Smart Modular Homes** (30–60 day delivery)\n3. **Executive Leadership** (Chairman Sushanthlal Krishnan, Dr. K U Shaji Sharma, CEO Ajayakumar Meenoth, Sudheena Vinod)\n4. **Statutory Cooperative Governance & Membership**\n\nHow may I assist your inquiry today? (മലയാളത്തിലും ചോദിക്കാവുന്നതാണ്)';
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
    }

    const lastMessage = messages[messages.length - 1];
    const userQuery = lastMessage.content || '';
    const isCurrentMalayalam = isMalayalam(userQuery);
    const anyPastMalayalam = messages.some((m: any) => m.role === 'user' && isMalayalam(m.content || ''));
    const explicitEnglish = /^(in english|english please|speak english)/i.test(userQuery.trim());
    const userIsMalayalam = !explicitEnglish && (isCurrentMalayalam || anyPastMalayalam);

    const languageInstruction = userIsMalayalam
      ? `\n\nCRITICAL MANDATORY INSTRUCTION: The user is communicating in MALAYALAM (മലയാളം). You MUST reply 100% EXCLUSIVELY in pure, fluent MALAYALAM script (മലയാളത്തിൽ മാത്രം മറുപടി നൽകുക). DO NOT write in English.`
      : ``;

    // 1. If Gemini API key is configured in AWS Amplify
    if (process.env.GEMINI_API_KEY) {
      try {
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;
        const promptContents = [
          { role: 'user', parts: [{ text: `${SALFORD_SYSTEM_PROMPT}${languageInstruction}\n\nUser Question: ${userQuery}` }] },
        ];

        const geminiRes = await fetch(geminiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: promptContents }),
        });

        if (geminiRes.ok) {
          const geminiData = await geminiRes.json();
          const replyText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
          if (replyText) {
            return NextResponse.json({ reply: replyText, model: 'gemini-1.5-flash' });
          }
        }
      } catch (geminiError) {
        console.warn('Gemini API call fallback to grounded engine:', geminiError);
      }
    }

    // 2. If OpenAI API key is configured
    if (process.env.OPENAI_API_KEY) {
      try {
        const openAiRes = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              { role: 'system', content: `${SALFORD_SYSTEM_PROMPT}${languageInstruction}` },
              ...messages.slice(-5),
            ],
            max_tokens: 600,
          }),
        });

        if (openAiRes.ok) {
          const openAiData = await openAiRes.json();
          const replyText = openAiData.choices?.[0]?.message?.content;
          if (replyText) {
            return NextResponse.json({ reply: replyText, model: 'gpt-4o-mini' });
          }
        }
      } catch (openaiErr) {
        console.warn('OpenAI API call fallback to grounded engine:', openaiErr);
      }
    }

    // 3. Grounded Knowledge Engine (Zero-latency fallback, 100% accurate, bilingual)
    const reply = generateKnowledgeResponse(userQuery, userIsMalayalam);
    return NextResponse.json({ reply, model: 'salford-grounded-engine' });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Failed to process conversation' }, { status: 500 });
  }
}
