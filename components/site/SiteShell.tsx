'use client';
import { useCallback, useState, type ReactNode } from 'react';
import { MotionConfig, motion } from 'framer-motion';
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
    // reducedMotion="user": with the OS "reduce motion" setting on, transform animations
    // jump straight to their end state instead of playing (they still resolve, never stick).
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={ready}>
        <div id="top" className="site flex min-h-screen flex-col">
          {intro && <Preloader onDone={handleDone} />}
          <Navbar />
          <motion.main
            className="flex-1"
            initial={{ opacity: 0, filter: 'blur(12px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.main>
          <Footer />
        </div>
      </IntroContext.Provider>
    </MotionConfig>
  );
}
