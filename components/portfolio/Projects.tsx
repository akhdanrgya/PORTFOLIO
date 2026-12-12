'use client';
import { useRef, useState, type MouseEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import type { Project } from '@/lib/supabase';
import { useLanguage } from '@/lib/LanguageContext';
import Parallax from '@/components/site/Parallax';
import ParallaxImage from '@/components/site/ParallaxImage';
import Reveal from '@/components/site/Reveal';

type ProjectListProps = {
  projects: Project[];
  /** Max rows to show; omit to show everything. */
  limit?: number;
  showViewAll?: boolean;
  title?: string;
  /** Hide the section heading (when the page already has an h1). */
  headingless?: boolean;
};

/** Featured projects first, keeping the admin-defined order otherwise. */
export function sortProjects(projects: Project[]): Project[] {
  return [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));
}

export default function Projects({
  projects,
  limit,
  showViewAll = true,
  title,
  headingless = false,
}: ProjectListProps) {
  const { t } = useLanguage();
  const listRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<Project | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 300, damping: 30, mass: 0.6 });

  const rows =
    typeof limit === 'number' ? sortProjects(projects).slice(0, limit) : sortProjects(projects);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <section id="work" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <div
        className={`mb-12 flex-wrap items-end justify-between gap-6 sm:mb-16 ${headingless ? 'hidden lg:flex lg:justify-end' : 'flex'}`}
      >
        <Parallax axis="x" distance={-64} className={headingless ? 'hidden' : undefined}>
          <h2 hidden={headingless} className="site-display text-[clamp(3rem,8vw,7rem)]">
            {title ?? t('v3.work.title')}
          </h2>
        </Parallax>
        <span className="site-hand hidden -rotate-3 text-3xl text-cobalt lg:block">
          {t('v3.work.note')} ↓
        </span>
      </div>

      {rows.length === 0 ? (
        <p className="rounded-3xl border-2 border-dashed border-indigo-ink/30 p-10 text-center text-lg text-ink-soft">
          {t('projects.noProjects')}
        </p>
      ) : (
        <div
          ref={listRef}
          className="relative border-t-2 border-indigo-ink"
          onMouseMove={handleMove}
          onMouseLeave={() => setHovered(null)}
        >
          {rows.map((project, i) => (
            <Reveal key={project.id} delay={Math.min(i, 5) * 0.08}>
              <ProjectRow project={project} onHover={setHovered} />
            </Reveal>
          ))}

          {/* Cursor-following preview, desktop pointer devices only */}
          <AnimatePresence>
            {hovered?.thumbnail_url && (
              <motion.div
                key={hovered.id}
                className="pointer-events-none absolute top-0 left-0 z-20 hidden aspect-[4/3] w-[22rem] overflow-hidden rounded-3xl border-4 border-indigo-ink bg-paper shadow-[8px_8px_0_0_#1a1530] [@media(hover:hover)]:lg:block"
                style={{ x: springX, y: springY, translateX: '-50%', translateY: '-110%' }}
                initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                exit={{ opacity: 0, scale: 0.7, rotate: 4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              >
                <Image
                  src={hovered.thumbnail_url}
                  alt=""
                  fill
                  sizes="352px"
                  className="object-cover object-top"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {showViewAll && rows.length > 0 && (
        <div className="mt-12 flex justify-center">
          <Link href="/projects" className="pill pill-solid-ink">
            {t('v3.work.all')}
          </Link>
        </div>
      )}
    </section>
  );
}

function ProjectRow({ project, onHover }: { project: Project; onHover: (p: Project) => void }) {
  const { t } = useLanguage();
  const year = project.created_at ? new Date(project.created_at).getFullYear() : null;

  return (
    <Link
      href={`/projects/${project.id}`}
      onMouseEnter={() => onHover(project)}
      onFocus={() => onHover(project)}
      className="group relative grid grid-cols-1 gap-4 border-b-2 border-indigo-ink py-7 transition-colors duration-300 hover:bg-sunflower focus-visible:bg-sunflower sm:py-9 lg:grid-cols-12 lg:items-center lg:gap-6 lg:px-4"
    >
      {project.thumbnail_url && (
        <ParallaxImage
          src={project.thumbnail_url}
          alt=""
          sizes="(max-width: 1024px) 100vw, 0px"
          className="aspect-[16/9] rounded-2xl border-2 border-indigo-ink lg:hidden"
        />
      )}

      <h3 className="site-display text-[clamp(2rem,4.6vw,4rem)] transition-transform duration-300 group-hover:translate-x-2 lg:col-span-6">
        {project.title}
        {project.featured && (
          <span className="ml-3 inline-block -translate-y-[0.4em] rounded-full bg-bubblegum px-3 py-1 align-middle text-xs font-semibold tracking-normal text-indigo-ink">
            {t('projects.featured')}
          </span>
        )}
      </h3>

      <p className="line-clamp-2 text-ink-soft lg:col-span-4">
        {project.category && (
          <span className="font-semibold text-indigo-ink">{project.category}. </span>
        )}
        {project.tech_stack?.slice(0, 4).join(', ')}
      </p>

      <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:justify-end">
        {year && <span className="tabular-nums text-ink-soft">{year}</span>}
        <span
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-indigo-ink transition-all duration-300 group-hover:-rotate-45 group-hover:bg-indigo-ink group-hover:text-sunflower"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5">
            <path
              d="M5 12h14m-6-6 6 6-6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </Link>
  );
}
