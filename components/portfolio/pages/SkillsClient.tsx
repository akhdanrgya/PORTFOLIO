'use client';
import Image from 'next/image';
import { useLanguage } from '@/lib/LanguageContext';
import type { Skill } from '@/lib/supabase';
import type { TranslationKey } from '@/lib/translations';
import PageHeader from '@/components/site/PageHeader';
import { defaultSkills } from '@/components/portfolio/Skills';
import Reveal from '@/components/site/Reveal';

type Group = { labelKey: TranslationKey; categories: string[]; accent: string };

const groups: Group[] = [
  { labelKey: 'skills.languages', categories: ['Language'], accent: 'hover:bg-sunflower' },
  {
    labelKey: 'skills.frontend',
    categories: ['Framework', 'Frontend'],
    accent: 'hover:bg-bubblegum',
  },
  {
    labelKey: 'skills.backend',
    categories: ['Backend'],
    accent: 'hover:bg-cobalt hover:text-paper',
  },
  { labelKey: 'skills.database', categories: ['Database'], accent: 'hover:bg-sunflower' },
  { labelKey: 'skills.tools', categories: ['Tools', 'Design'], accent: 'hover:bg-bubblegum' },
];

// Some legacy translation strings are all caps; normalise them for headings.
const toSentenceCase = (value: string) => value.charAt(0) + value.slice(1).toLowerCase();

const knownCategories = new Set(groups.flatMap((g) => g.categories));

export default function SkillsClient({ skills }: { skills: Skill[] }) {
  const { t } = useLanguage();
  const list = skills.length > 0 ? skills : defaultSkills;
  const uncategorized = list.filter((s) => !s.category || !knownCategories.has(s.category));

  const rows = groups
    .map((g) => ({
      label: toSentenceCase(t(g.labelKey)),
      accent: g.accent,
      items: list.filter((s) => s.category && g.categories.includes(s.category)),
    }))
    .concat(
      uncategorized.length
        ? [{ label: 'Other', accent: 'hover:bg-sunflower', items: uncategorized }]
        : [],
    )
    .filter((row) => row.items.length > 0);

  return (
    <>
      <PageHeader title={t('v3.skills.title')} description={t('skills.desc')} />

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="border-t-2 border-indigo-ink">
          {rows.map((row, i) => (
            <Reveal
              key={row.label}
              delay={Math.min(i, 4) * 0.06}
              className="grid grid-cols-1 gap-6 border-b-2 border-indigo-ink py-10 lg:grid-cols-12 lg:gap-8"
            >
              <h2 className="site-display text-4xl sm:text-5xl lg:col-span-4">
                {row.label}
                <span className="ml-3 align-top text-lg font-medium tracking-normal text-ink-soft tabular-nums">
                  {row.items.length}
                </span>
              </h2>
              <ul className="flex flex-wrap gap-3 lg:col-span-8">
                {row.items.map((skill) => (
                  <li
                    key={skill.id}
                    className={`flex items-center gap-2.5 rounded-full border-2 border-indigo-ink px-4 py-2 text-lg font-medium transition-all duration-200 hover:-translate-y-0.5 hover:-rotate-2 ${row.accent}`}
                  >
                    {skill.icon_url && (
                      <Image
                        src={skill.icon_url}
                        alt=""
                        width={22}
                        height={22}
                        className="h-[22px] w-[22px] object-contain"
                      />
                    )}
                    {skill.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
