import type { Metadata, Viewport } from 'next';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#06070B',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'SALFORD Future Highway City | The Highway Destination of the Future',
  description:
    'A world-class 4-acre highway wayside city network on National Highway 66 (NH 66) in Kerala, India. Featuring 150kW+ DC EV Fast Charging, Malabar Heritage Diners, Executive Boardrooms, and Luxury Rest Suites.',
  keywords: [
    'Salford Future Highway City',
    'NH 66 Kerala',
    'Highway Wayside Amenities',
    'EV Fast Charging Station',
    'NexMile Super-App',
    'Highway Rest Stop India',
    'Salford Cooperative Society'
  ],
  authors: [{ name: 'Salford Multi-State Cooperative Society Limited' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark bg-[#06070B] text-slate-100 antialiased selection:bg-[#FF9F1C] selection:text-black overflow-x-hidden max-w-[100vw]">
      <body className="bg-[#06070B] text-slate-100 min-h-screen flex flex-col relative overflow-x-hidden max-w-[100vw] w-full">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
