'use client';
import Image from 'next/image';
import type { Experience } from '@/lib/supabase';
import { useLanguage } from '@/lib/LanguageContext';
import Parallax from '@/components/site/Parallax';
import Reveal from '@/components/site/Reveal';

export default function ExperienceSection({ experiences }: { experiences: Experience[] }) {
  const { locale, t } = useLanguage();

  if (experiences.length === 0) return null;

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return t('experience.present');
    return new Date(dateStr).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-US', {
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <section id="experience" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <Parallax axis="x" distance={64}>
        <h2 className="site-display mb-14 text-[clamp(3rem,8vw,7rem)]">
          {t('experience.title1')}
          {t('experience.title2')}
        </h2>
      </Parallax>

      <ol className="border-t-2 border-indigo-ink">
        {experiences.map((exp, i) => (
          <Reveal
            as="li"
            delay={Math.min(i, 4) * 0.08}
            key={exp.id}
            className="group grid grid-cols-1 gap-4 border-b-2 border-indigo-ink py-8 sm:py-10 lg:grid-cols-12 lg:gap-8"
          >
            <p className="tabular-nums text-ink-soft lg:col-span-3 lg:pt-3">
              <time dateTime={exp.start_date ?? undefined}>{formatDate(exp.start_date)}</time>
              {' – '}
              <time dateTime={exp.end_date ?? undefined}>{formatDate(exp.end_date)}</time>
            </p>

            <div className="flex items-start gap-5 lg:col-span-9">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-indigo-ink bg-sunflower transition-transform duration-300 group-hover:rotate-12">
                {exp.logo_url ? (
                  <Image
                    src={exp.logo_url}
                    alt=""
                    fill
                    sizes="56px"
                    className="bg-paper object-contain p-1.5"
                  />
                ) : (
                  <span className="site-display text-lg" aria-hidden="true">
                    {exp.company.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <h3 className="site-display text-3xl sm:text-4xl">{exp.role}</h3>
                <p className="mt-1 text-lg font-semibold text-cobalt">{exp.company}</p>
                {exp.description && (
                  <p className="mt-4 max-w-[65ch] leading-relaxed whitespace-pre-line text-ink-soft">
                    {exp.description}
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
