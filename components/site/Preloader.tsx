'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';

const SESSION_KEY = 'akhdan-intro-seen';
const DURATION_MS = 1400;

export default function Preloader({ onDone }: { onDone: () => void }) {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [skip, setSkip] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      // sessionStorage can be unavailable (privacy mode); just play the intro.
    }

    if (seen || reduceMotion) {
      setSkip(true);
      onDone();
      return;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / DURATION_MS, 1);
      // ease-out so the last few percent linger a little
      setCount(Math.round((1 - Math.pow(1 - progress, 3)) * 100));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        try {
          sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          // ignore
        }
        setVisible(false);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone, reduceMotion]);

  if (skip) return null;

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-cobalt p-6 text-paper sm:p-10"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <span className="site-hand text-3xl text-sunflower sm:text-4xl">
            {t('v3.preloader')}…
          </span>
          <div className="flex items-end justify-between gap-6">
            <span className="site-display text-[28vw] leading-[0.8] tabular-nums sm:text-[20vw]">
              {count}
            </span>
            <span className="site-display mb-[2vw] text-[8vw] sm:text-[6vw]">%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
