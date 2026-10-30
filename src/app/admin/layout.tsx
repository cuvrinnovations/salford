import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Salford Cooperative Admin CMS Portal',
  description: 'Executive management portal for Salford Multi-State Housing and Construction Cooperative Society Limited',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-black min-h-screen text-white antialiased">
      {children}
    </div>
  );
}
