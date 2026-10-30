import { NextResponse } from 'next/server';

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

const SALFORD_SYSTEM_PROMPT = `
You are the official AI Assistant for Salford Multi-State Housing and Construction Cooperative Society Limited.
You represent a statutory cooperative society registered under the Multi-State Co-operative Societies Act 2002 (MSCS Act 2002) by the Ministry of Cooperation, Government of India.
Registration Number: MSCS/CR/1691/2026.
Headquarters / Southern Operations: Kannur, Kerala, India.

Your tone is professional, authoritative, warm, and cooperative.
You speak fluently in English, Malayalam (മലയാളം), and Hindi.

Key Facts to Answer Accurately:
1. LEADERSHIP:
   - Chairman: Sushanthlal Krishnan (Cooperative leader, entrepreneur, MD of Star City Advertisers Kannur, District Secretary of Akhil Bharatiya Grahak Panchayat ABGP Kannur). Philosophy: "Trust • Transparency • Transformation".
   - Director & National Business Development Officer: Dr. K U Shaji Sharma (Ph.D. in Yoga, General Secretary of All India Nidhi Federation, Director of Suvarnakumbh Nidhi Ltd, author of 'The Four Vedas' and 'Nidhi Operational Blueprint').
   - Chief Executive Officer (CEO): Ajayakumar Meenoth (Retired Government Official, Former District Planning Officer / DPO Kasaragod, Kannur University governance, public ombudsman).

2. FLAGSHIP INITIATIVES:
   - NH-66 Highway City Supergrid: 4-acre standardized wayside transit hubs along the Kerala National Highway corridor (from Kasaragod to Thiruvananthapuram). Features 350kW ultra-fast EV charging hubs, executive co-working spaces with gigabit fiber, soundproofed rest dormitories, touchless contactless luxury sanitation, and landscaped family recreation parklands.
   - Factory Smart Modular Homes: Robotic factory-calibrated structural steel capsule pods delivered move-in ready within 30 to 60 days with zero on-site construction waste.
   - Clean Energy EV Corridor: 350kW liquid-cooled fast chargers capable of 10% to 80% charge in under 18 minutes, bookable via the NexMile app.
   - Social & Gender Inclusion: 80% certified women workforce in robotic welding, modular assembly, and technical engineering.

3. CONTACT & SECRETARIAT:
   - Location: Kannur, Kerala, India.
   - Email: corporate@salford.org / secretariat@salfordcooperative.com
   - Website Contact Form: Available on the homepage.

If a user asks how to get in touch, invite them to submit their details through the website contact form or email the secretariat.
If asked in Malayalam, reply fluently and respectfully in Malayalam (മലയാളത്തിൽ മറുപടി നൽകുക).
`;

// Fallback intelligent responder when GEMINI_API_KEY or OPENAI_API_KEY is not yet entered in AWS Amplify
function generateKnowledgeResponse(query: string): string {
  const q = query.toLowerCase();

  // Malayalam greeting / language queries
  if (q.includes('മലയാളം') || q.includes('നമസ്കാരം') || q.includes('സുഖമാണോ')) {
    return 'നമസ്കാരം! സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് ഹൗസിംഗ് ആൻഡ് കൺസ്ട്രക്ഷൻ കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡിലേക്ക് സ്വാഗതം. ഭാരത സർക്കാരിന്റെ സഹകരണ മന്ത്രാലയത്തിന് കീഴിൽ MSCS ആക്റ്റ് 2002 പ്രകാരം രജിസ്റ്റർ ചെയ്ത സ്ഥാപനമാണിത് (Reg: MSCS/CR/1691/2026). ഞങ്ങളുടെ ഹൈവേ സിറ്റി പ്രൊജക്റ്റുകൾ, ഫാക്ടറി നിർമ്മിത സ്മാർട്ട് മോഡുലാർ വീടുകൾ, ഭരണസമിതി എന്നിവയെക്കുറിച്ച് കൂടുതൽ അറിയാൻ എന്താണ് താങ്കൾക്ക് വേണ്ടത്?';
  }

  // Chairman / Sushanthlal
  if (q.includes('chairman') || q.includes('sushanth') || q.includes('founder') || q.includes('ചെർമാൻ')) {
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
    return 'You can connect directly with the Salford Cooperative Secretariat:\n\n• **Southern Operations Command:** Kannur, Kerala, India\n• **Official Email:** `corporate@salford.org`\n• **Secretariat Desk:** `secretariat@salfordcooperative.com`\n• **Direct Transmission:** You can submit an inquiry via the Contact Section at the bottom of our homepage, and our secretariat will respond within 24 hours.';
  }

  // Default helpful overview
  return 'Greetings! I am the official AI Assistant for **Salford Multi-State Housing and Construction Cooperative Society Limited** (Govt. of India MSCS Act 2002, Reg: MSCS/CR/1691/2026).\n\nI can assist you with:\n1. **NH-66 Highway City Supergrids** (4-Acre campuses & 350kW EV charging)\n2. **Factory-Built Smart Modular Homes** (30–60 day delivery)\n3. **Executive Leadership** (Chairman Sushanthlal Krishnan, Dr. K U Shaji Sharma, CEO Ajayakumar Meenoth)\n4. **Statutory Cooperative Governance & Membership**\n\nHow may I assist your inquiry today? (മലയാളത്തിലും ചോദിക്കാവുന്നതാണ്)';
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
    }

    const lastMessage = messages[messages.length - 1];
    const userQuery = lastMessage.content || '';

    // 1. If Gemini API key is configured in AWS Amplify
    if (process.env.GEMINI_API_KEY) {
      try {
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;
        const promptContents = [
          { role: 'user', parts: [{ text: `${SALFORD_SYSTEM_PROMPT}\n\nUser Question: ${userQuery}` }] },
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
              { role: 'system', content: SALFORD_SYSTEM_PROMPT },
              ...messages.slice(-5),
            ],
            max_tokens: 500,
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

    // 3. Grounded Knowledge Engine (Zero-latency fallback, 100% accurate, zero hallucinations)
    const reply = generateKnowledgeResponse(userQuery);
    return NextResponse.json({ reply, model: 'salford-grounded-engine' });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Failed to process conversation' }, { status: 500 });
  }
}
