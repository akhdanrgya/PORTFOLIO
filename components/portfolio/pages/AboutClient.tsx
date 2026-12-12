'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import type { About } from '@/lib/supabase';
import PageHeader from '@/components/site/PageHeader';
import Reveal from '@/components/site/Reveal';

const DEFAULT_BIO = `As a developer, I don't just write code; I construct digital environments. My methodology is deeply rooted in structural integrity—ensuring every component, from the backend database schema to the client-side rendering pipeline, serves a distinct, optimized purpose without unnecessary bloat.

I thrive on untangling complexity. By breaking down convoluted business logic into elegant, performant micro-services and modular UI components, I prioritize clear signals over digital noise. Design is how it works, and I build it to work flawlessly.`;

const DEFAULT_TAGLINE =
  'I engineer scalable systems and craft precise user interfaces. My approach merges architectural rigor with modern web technologies to build solutions that endure.';

export default function AboutClient({ about }: { about: About | null }) {
  const { t } = useLanguage();

  const photo = about?.profile_photo_url ? (
    <div className="sticker-wobble relative mx-auto aspect-[4/5] w-full max-w-xs -rotate-3 overflow-hidden rounded-[2rem] border-[6px] border-paper bg-bubblegum shadow-[10px_10px_0_0_#1a1530] [--tilt:-3deg] lg:max-w-none">
      <Image
        src={about.profile_photo_url}
        alt="Akhdan Anargya"
        fill
        sizes="(max-width: 1024px) 320px, 30vw"
        className="object-cover"
        priority
      />
    </div>
  ) : undefined;

  return (
    <>
      <PageHeader
        title={`${t('about.title1')}${t('about.title2')}`}
        description={about?.tagline || DEFAULT_TAGLINE}
        aside={photo}
      />

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
        <h2 className="site-display text-5xl sm:text-6xl lg:col-span-4">{t('about.philosophy')}</h2>
        <p className="text-xl leading-relaxed whitespace-pre-line text-ink-soft sm:text-2xl lg:col-span-8">
          {about?.bio || DEFAULT_BIO}
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Reveal
            as="article"
            delay={0.0}
            className="flex flex-col rounded-[2rem] border-2 border-indigo-ink p-8"
          >
            <h3 className="text-sm font-semibold text-ink-soft">{t('about.currentRole')}</h3>
            <p className="site-display mt-4 text-5xl">Fullstack Developer</p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-8">
              {['React', 'Node.js', 'TypeScript'].map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border-2 border-indigo-ink px-3 py-1 text-sm font-medium"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            as="article"
            delay={0.12}
            className="flex flex-col rounded-[2rem] border-2 border-indigo-ink bg-bubblegum p-8 md:-rotate-1"
          >
            <h3 className="text-sm font-semibold">{t('about.education')}</h3>
            <p className="site-display mt-4 text-5xl">Telkom University</p>
            <p className="mt-auto pt-8 leading-relaxed">
              Solidified my foundation in computer science, algorithmic thinking, and rigorous
              software engineering principles.
            </p>
          </Reveal>

          <Reveal
            as="article"
            delay={0.24}
            className="flex flex-col rounded-[2rem] border-2 border-indigo-ink bg-sunflower p-8 md:rotate-1"
          >
            <h3 className="text-sm font-semibold">{t('about.leadership')}</h3>
            <p className="site-display mt-4 text-5xl">Founder @ GokilTech</p>
            <p className="mt-auto pt-8 leading-relaxed">
              Spearheading technical innovation and architecting scalable solutions from the ground
              up to solve complex market challenges.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-wrap gap-3">
          <Link href="/projects" className="pill pill-solid-ink">
            {t('v3.work.all')}
          </Link>
          <Link href="/contact" className="pill">
            {t('v3.nav.letsTalk')}
          </Link>
        </div>
      </section>
    </>
  );
}
