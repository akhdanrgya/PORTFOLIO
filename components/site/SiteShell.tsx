'use client';
import { useCallback, useState, type ReactNode } from 'react';
import Navbar from '@/components/portfolio/Navbar';
import Footer from '@/components/portfolio/Footer';
import Preloader from './Preloader';
import { IntroContext } from './IntroContext';

type SiteShellProps = {
  children: ReactNode;
  /** Show the one-time intro overlay (home page only). */
  intro?: boolean;
};

export default function SiteShell({ children, intro = false }: SiteShellProps) {
  const [ready, setReady] = useState(!intro);
  const handleDone = useCallback(() => setReady(true), []);

  return (
    <IntroContext.Provider value={ready}>
      <div id="top" className="site flex min-h-screen flex-col">
        {intro && <Preloader onDone={handleDone} />}
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </IntroContext.Provider>
  );
}
