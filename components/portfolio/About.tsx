'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import type { About } from '@/lib/supabase';
import { useLanguage } from '@/lib/LanguageContext';
import Parallax from '@/components/site/Parallax';
import Reveal from '@/components/site/Reveal';

export default function AboutSection({ about }: { about: About | null }) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<string | null>(null);
  const photos = about?.banner_photos ?? [];

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const facts = [
    { label: t('about.university'), value: 'Telkom University' },
    { label: t('about.major'), value: t('about.majorValue') },
    { label: t('about.role'), value: 'Fullstack Developer' },
    { label: t('about.startup'), value: 'GokilTech' },
  ];

  return (
    <section id="about" className="relative isolate overflow-hidden bg-indigo-ink text-paper">
      {/* Ghost wordmark sliding sideways behind the content */}
      <Parallax
        axis="x"
        distance={-360}
        className="pointer-events-none absolute top-10 left-0 -z-10 whitespace-nowrap select-none"
      >
        <span
          className="site-display block text-[22vw] leading-none text-transparent [-webkit-text-stroke:2px_rgba(251,250,247,0.08)]"
          aria-hidden="true"
        >
          Akhdan Anargya Arisadi
        </span>
      </Parallax>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
        <Parallax distance={48} className="lg:col-span-8">
          <h2 className="site-hand mb-6 -rotate-2 text-4xl text-sunflower">
            {t('about.subtitle')}
          </h2>
          <Reveal>
            <p className="text-[clamp(1.6rem,3.2vw,2.6rem)] leading-[1.25] font-medium tracking-tight">
              {about?.bio || t('about.bio')}
            </p>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="https://linkedin.com/in/akhdan-anargya-arisadi-b67100270/"
              target="_blank"
              rel="noopener noreferrer"
              className="pill pill-solid-sun"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/akhdanrgya"
              target="_blank"
              rel="noopener noreferrer"
              className="pill pill-ghost-light"
            >
              GitHub
            </a>
            <Link href="/about" className="pill pill-ghost-light">
              {t('v3.about.title')}
            </Link>
          </div>
        </Parallax>

        <Parallax distance={-80} className="self-end lg:col-span-4">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-1">
            {facts.map((fact) => (
              <div key={fact.label} className="border-t border-paper/25 pt-4">
                <dt className="text-sm text-paper/60">{fact.label}</dt>
                <dd className="site-display mt-1 text-2xl sm:text-3xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Parallax>
      </div>

      {photos.length > 0 && (
        <div className="flex gap-4 overflow-x-auto px-5 pb-24 sm:px-8 [scrollbar-width:none]">
          {photos.map((photo, i) => (
            <button
              key={photo}
              type="button"
              onClick={() => setSelected(photo)}
              className="relative aspect-[4/3] w-[72vw] shrink-0 overflow-hidden rounded-3xl border-4 border-paper transition-transform duration-300 hover:-rotate-2 sm:w-[28rem]"
              style={{ rotate: `${i % 2 === 0 ? -1.5 : 1.5}deg` }}
              aria-label={`Open photo ${i + 1}`}
            >
              <Image
                src={photo}
                alt=""
                fill
                sizes="(max-width: 640px) 72vw, 448px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-indigo-ink/90 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo preview"
          >
            <button
              type="button"
              className="pill pill-solid-sun absolute top-6 right-6"
              onClick={() => setSelected(null)}
            >
              {t('v3.nav.close')}
            </button>
            <motion.img
              src={selected}
              alt=""
              className="max-h-[85vh] max-w-full rounded-3xl border-4 border-paper object-contain"
              initial={{ scale: 0.9, rotate: -3 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.9, rotate: 3 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
