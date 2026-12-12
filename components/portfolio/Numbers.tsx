'use client';
import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import type { TranslationKey } from '@/lib/translations';
import Parallax from '@/components/site/Parallax';
import Reveal from '@/components/site/Reveal';

type Stat = { value: number; suffix?: string; labelKey: TranslationKey };

type NumbersProps = {
  projectCount: number;
  skillCount: number;
  certificationCount: number;
};

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setValue(to);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1200, 1);
      setValue(Math.round((1 - Math.pow(1 - p, 3)) * to));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, to]);

  return (
    <>
      <span className="sr-only">
        {to}
        {suffix}
      </span>
      <span ref={ref} className="tabular-nums" aria-hidden="true">
        {value}
        {suffix}
      </span>
    </>
  );
}

export default function Numbers({ projectCount, skillCount, certificationCount }: NumbersProps) {
  const { t } = useLanguage();

  const stats: Stat[] = [
    { value: Math.max(projectCount, 10), suffix: '+', labelKey: 'v3.numbers.projects' },
    { value: Math.max(skillCount, 15), suffix: '+', labelKey: 'v3.numbers.tech' },
    { value: 4, suffix: '+', labelKey: 'v3.numbers.years' },
  ];
  if (certificationCount > 0) {
    stats.push({ value: certificationCount, labelKey: 'v3.numbers.certs' });
  }

  return (
    <section aria-labelledby="numbers-title" className="border-y-2 border-indigo-ink bg-sunflower">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
        <div className="mb-12 flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <h2 id="numbers-title" className="site-display text-[clamp(2.6rem,6vw,5rem)]">
            {t('v3.numbers.title')}
          </h2>
          <span className="site-hand -rotate-3 text-3xl text-cobalt">{t('v3.numbers.note')}</span>
        </div>
        <Reveal>
          <dl
            className={`grid grid-cols-2 gap-x-6 gap-y-12 ${stats.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}
          >
            {stats.map((stat, i) => (
              <Parallax
                key={stat.labelKey}
                distance={[32, -48, 72, -24][i % 4]}
                className="border-t-2 border-indigo-ink pt-5"
              >
                <dd className="site-display text-[clamp(4rem,10vw,8.5rem)]">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="mt-2 text-lg font-medium">{t(stat.labelKey)}</dt>
              </Parallax>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
