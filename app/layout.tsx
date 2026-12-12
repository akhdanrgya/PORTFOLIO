import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Caveat } from 'next/font/google';
import './globals.css';
import ToastContainer from '@/components/ui/Toast';
import { LanguageProvider } from '@/lib/LanguageContext';
import { Analytics } from '@vercel/analytics/react';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz', 'wdth'],
  variable: '--font-bricolage',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Akhdan Anargya Arisadi — Software Engineer & Founder of GokilTech',
  description:
    'Portfolio of Akhdan Anargya Arisadi — Software Engineer, Fullstack Developer, Information Systems Student at Telkom University, and Founder of GokilTech.',
  keywords: [
    'Akhdan Anargya',
    'Fullstack Developer',
    'Software Engineer',
    'GokilTech',
    'Telkom University',
  ],
  authors: [{ name: 'Akhdan Anargya Arisadi' }],
  // Ask the Dark Reader extension not to recolour the site.
  other: { 'darkreader-lock': 'true' },
  openGraph: {
    title: 'Akhdan Anargya Arisadi — Software Engineer',
    description: 'Portfolio of Akhdan — Software Engineer & Founder of GokilTech',
    type: 'website',
  },
};

// One light theme only: opt out of browser/OS auto dark mode.
export const viewport: Viewport = {
  colorScheme: 'only light',
  themeColor: '#2b3bff',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`relative scroll-smooth ${bricolage.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-paper text-indigo-ink antialiased" suppressHydrationWarning>
        <LanguageProvider>
          {children}
          <ToastContainer />
          <Analytics />
        </LanguageProvider>
      </body>
    </html>
  );
}
