import type { Metadata, Viewport } from 'next';
import SmoothScroll from '@/components/SmoothScroll';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'SALFORD Cooperative Society | Highway City & Smart Modular Homes',
  description:
    'Official portal of Salford Multi-State Housing and Construction Cooperative Society Limited (MSCS/CR/1691/2026, Ministry of Cooperation, Govt. of India). Engineering 350kW EV Highway Cities on Kerala NH-66 and precision factory-built Smart Modular Homes with an 80% women engineering workforce.',
  keywords: [
    'Salford Cooperative Society',
    'Salford Highway City',
    'Salford Smart Modular Homes',
    'MSCS/CR/1691/2026',
    'Ministry of Cooperation Govt of India',
    'NH 66 Kerala Wayside Amenities',
    '350kW DC EV Fast Charging Station',
    'NexMile Super-App',
    'Factory Built Modular Homes Kerala',
    'Precision Steel Capsule Homes',
    '80% Women Engineering Workforce',
    'Zero Waste Construction India',
    'Kerala EV Corridor Supergrid',
    'Kochi Multi-State Cooperative',
    'Kannur Multi-State Cooperative'
  ],
  authors: [{ name: 'Salford Multi-State Housing & Construction Cooperative Society Limited' }],
  creator: 'Salford Multi-State Cooperative Society Limited',
  publisher: 'Ministry of Cooperation, Government of India',
  metadataBase: new URL('https://salfordcooperative.com'),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/assets/salford_logo_emblem.png', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://salfordcooperative.com',
    siteName: 'SALFORD Multi-State Cooperative Society',
    title: 'SALFORD Cooperative Society | Highway City & Smart Modular Homes',
    description:
      'Pioneering sovereign national infrastructure: 350kW EV Highway Cities on Kerala NH-66 and 30-60 day precision factory-built modular homes powered by an 80% women engineering workforce. Reg: MSCS/CR/1691/2026.',
    images: [
      {
        url: '/assets/twilight_campus.jpg',
        width: 1920,
        height: 1080,
        alt: 'Salford Highway City 4-Acre Plaza and Smart Modular Home Architecture',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SALFORD Cooperative | Highway City & Modular Homes',
    description:
      'Sovereign national infrastructure enterprise under Ministry of Cooperation, Govt. of India (MSCS/CR/1691/2026). 350kW EV Supergrids on NH-66 & precision capsule homes.',
    images: ['/assets/twilight_campus.jpg'],
  },
  other: {
    'geo.region': 'IN-KL',
    'geo.placename': 'Kannur, Kerala, India',
    'geo.position': '11.8745;75.3704',
    'ICBM': '11.8745, 75.3704',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Comprehensive AEO (Answer Engine Optimization) & SEO Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'GovernmentOrganization',
        '@id': 'https://salfordcooperative.com/#organization',
        name: 'Salford Multi-State Housing and Construction Cooperative Society Limited',
        alternateName: ['Salford Cooperative', 'Salford Society', 'Salford Highway City'],
        identifier: 'MSCS/CR/1691/2026',
        url: 'https://salfordcooperative.com',
        logo: 'https://salfordcooperative.com/assets/twilight_campus.jpg',
        description:
          'A statutory national multi-state cooperative society registered under the MSCS Act 2002 by the Ministry of Cooperation, Government of India. Engineering standardized 4-acre highway city supergrids on NH-66 and robotic factory-built smart modular homes.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Kannur',
          addressRegion: 'Kerala',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 11.8745,
          longitude: 75.3704,
        },
        department: [
          {
            '@type': 'Organization',
            name: 'Salford Highway City Division',
            description: '350kW DC EV fast charging highway wayside plazas along Kerala NH-66 spine.',
          },
          {
            '@type': 'Organization',
            name: 'Salford Smart Modular Homes Division',
            description: 'Robotic precision factory-built steel capsule homes delivered in 30 to 60 days.',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://salfordcooperative.com/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is Salford Cooperative Society?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Salford Multi-State Housing and Construction Cooperative Society Limited is a national cooperative enterprise established under the Multi-State Cooperative Societies Act 2002 (Registration No: MSCS/CR/1691/2026) under the Ministry of Cooperation, Government of India. It develops landmark national infrastructure, ultra-fast 350kW electric highway plazas, and robotic factory-manufactured modular homes.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is Salford Highway City on Kerala NH-66?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Salford Highway City is a network of standardized 4-acre wayside transit plazas located along Kerala National Highway 66 (NH-66). Each plaza features 350kW DC liquid-cooled EV superchargers, private sleep pods, executive coworking suites, contactless hygienic restrooms, food courts, and certified emergency rooftop vertiports, managed through the NexMile digital app.',
            },
          },
          {
            '@type': 'Question',
            name: 'What are Salford Smart Modular Homes?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Salford Smart Modular Homes are precision-engineered capsule pods constructed with high-tensile galvanized structural steel inside climate-controlled robotic factories. They are delivered move-in ready within 30 to 60 days with zero on-site construction waste and are engineered by an 80% women-led technical workforce.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the EV charging capacity at Salford Highway City?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Salford Highway City plazas are equipped with 350kW high-voltage DC fast chargers with liquid-cooled cables, delivering an 10% to 80% recharge in under 18 minutes for both passenger electric cars and heavy commercial freight trucks.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is Salford\'s women empowerment and employment mission?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Salford employs an 80% women engineering workforce in precision CNC manufacturing, robotic cutting, and structural assembly for its modular homes, with an institutional mandate to create 5,000+ certified green-collar jobs across Kerala by 2035.',
            },
          },
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className="dark bg-black text-white antialiased selection:bg-[#ff264a] selection:text-white overflow-x-hidden max-w-[100vw]"
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('salford-accent-theme');if(t){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-black text-white min-h-screen flex flex-col relative overflow-x-hidden max-w-[100vw] w-full">
        <ThemeProvider>
          <LanguageProvider>
            <SmoothScroll>{children}</SmoothScroll>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
