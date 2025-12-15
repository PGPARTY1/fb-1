import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import PageTransition from '@/components/motion/page-transition';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Pookie Studios | Virelia: Echoes of the Hollow Bloom',
  description:
    'Pookie Studios is an independent game studio from India building Virelia: Echoes of the Hollow Bloom in Unreal Engine 5.6.',
  metadataBase: new URL('https://pookiestudios.in'),
  openGraph: {
    title: 'Pookie Studios',
    description:
      'Independent game studio from India crafting Virelia: Echoes of the Hollow Bloom in Unreal Engine 5.6.',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pookie Studios',
    description:
      'Independent game studio from India crafting Virelia: Echoes of the Hollow Bloom in Unreal Engine 5.6.',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="relative min-h-screen bg-slate-950 text-slate-100">
          <div className="pointer-events-none fixed inset-0 -z-10 opacity-60">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.18),transparent_25%),radial-gradient(circle_at_80%_0%,rgba(14,165,233,0.18),transparent_22%),radial-gradient(circle_at_50%_50%,rgba(236,72,153,0.12),transparent_30%)]" />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/90 to-slate-950" />
          </div>
          <Header />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
