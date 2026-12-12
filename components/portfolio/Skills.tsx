'use client';
import Link from 'next/link';
import type { Skill } from '@/lib/supabase';
import { useLanguage } from '@/lib/LanguageContext';
import type { TranslationKey } from '@/lib/translations';
import Marquee from '@/components/site/Marquee';
import Parallax from '@/components/site/Parallax';
import Reveal from '@/components/site/Reveal';

export const defaultSkills: Skill[] = [
  'Java|Language',
  'JavaScript|Language',
  'TypeScript|Language',
  'Python|Language',
  'C|Language',
  'C++|Language',
  'C#|Language',
  'Golang|Language',
  'PHP|Language',
  'React|Framework',
  'React Native|Framework',
  'Expo|Framework',
  'Next.js|Framework',
  'Vue.js|Framework',
  'Laravel|Framework',
  'Tailwind CSS|Framework',
  'Node.js|Backend',
  'Express|Backend',
  'Flask|Backend',
  'Firebase|Backend',
  'Supabase|Backend',
  'PostgreSQL|Database',
  'MySQL|Database',
  'MongoDB|Database',
].map((entry, i) => {
  const [name, category] = entry.split('|');
  return { id: String(i + 1), name, icon_url: null, category, order_index: i + 1, created_at: '' };
});

type Service = {
  titleKey: TranslationKey;
  descKey: TranslationKey;
  categories: string[];
  accent: string;
};

const services: Service[] = [
  {
    titleKey: 'v3.services.frontend.title',
    descKey: 'v3.services.frontend.desc',
    categories: ['Framework', 'Frontend'],
    accent: 'bg-bubblegum',
  },
  {
    titleKey: 'v3.services.backend.title',
    descKey: 'v3.services.backend.desc',
    categories: ['Backend', 'Database'],
    accent: 'bg-sunflower',
  },
  {
    titleKey: 'v3.services.product.title',
    descKey: 'v3.services.product.desc',
    categories: ['Language', 'Tools', 'Design'],
    accent: 'bg-cobalt',
  },
];

export function SkillsMarquee({ skills }: { skills: Skill[] }) {
  const { t } = useLanguage();
  const list = skills.length > 0 ? skills : defaultSkills;

  return (
    <Parallax axis="x" distance={-224} rotate={1.5}>
      <div className="-mx-80 -rotate-1 border-y-2 border-indigo-ink bg-bubblegum py-4 text-indigo-ink sm:py-5">
        <Marquee
          speedSeconds={Math.max(24, list.length * 2)}
          items={[
            <span key="lead" className="site-hand text-3xl sm:text-4xl">
              {t('v3.marquee.building')}
            </span>,
            ...list.map((s) => (
              <span key={s.id} className="site-display text-3xl sm:text-5xl">
                {s.name}
              </span>
            )),
          ]}
        />
      </div>
    </Parallax>
  );
}

export default function Skills({ skills }: { skills: Skill[] }) {
  const { t } = useLanguage();
  const list = skills.length > 0 ? skills : defaultSkills;

  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <Parallax axis="x" distance={-64}>
        <h2 className="site-display mb-14 text-[clamp(3rem,8vw,7rem)]">{t('v3.services.title')}</h2>
      </Parallax>

      <div className="grid grid-cols-1 border-t-2 border-indigo-ink md:grid-cols-3">
        {services.map((service, i) => {
          const chips = list.filter((s) => s.category && service.categories.includes(s.category));
          return (
            <Reveal
              as="article"
              delay={i * 0.12}
              key={service.titleKey}
              className="flex flex-col gap-5 border-b-2 border-indigo-ink py-10 md:border-b-0 md:border-l-2 md:px-8 md:first:border-l-0 md:first:pl-0"
            >
              <span
                className={`h-14 w-14 rounded-full border-2 border-indigo-ink ${service.accent}`}
                aria-hidden="true"
              />
              <h3 className="site-display text-4xl sm:text-5xl">{t(service.titleKey)}</h3>
              <p className="max-w-[36ch] text-lg leading-relaxed text-ink-soft">
                {t(service.descKey)}
              </p>
              {chips.length > 0 && (
                <ul className="mt-auto flex flex-wrap gap-2 pt-4" aria-label={t(service.titleKey)}>
                  {chips.map((s) => (
                    <li
                      key={s.id}
                      className="rounded-full border-2 border-indigo-ink px-3 py-1 text-sm font-medium"
                    >
                      {s.name}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          );
        })}
      </div>

      <div className="mt-10 flex justify-end">
        <Link
          href="/skills"
          className="text-lg font-semibold underline decoration-2 underline-offset-4 hover:text-cobalt"
        >
          {t('skills.title1')}
          {t('skills.title2')}
        </Link>
      </div>
    </section>
  );
}
