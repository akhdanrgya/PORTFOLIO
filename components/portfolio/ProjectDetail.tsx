'use client';
import ParallaxImage from '@/components/site/ParallaxImage';
import Link from 'next/link';
import type { Project } from '@/lib/supabase';
import { useLanguage } from '@/lib/LanguageContext';
import Reveal from '@/components/site/Reveal';

export default function ProjectDetail({ project }: { project: Project | null }) {
  const { t } = useLanguage();

  if (!project) {
    return (
      <section className="flex min-h-[80vh] items-center bg-cobalt px-5 pt-32 pb-20 text-paper sm:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <h1 className="site-display max-w-[12ch] text-[clamp(3.4rem,10vw,8rem)]">
            {t('projects.notFound')}
          </h1>
          <p className="mt-6 max-w-[48ch] text-xl text-paper/85">{t('projects.notFoundDesc')}</p>
          <Link href="/projects" className="pill pill-solid-sun mt-10">
            {t('v3.work.all')}
          </Link>
        </div>
      </section>
    );
  }

  const hasFeatures = !!project.key_features && project.key_features.length > 0;

  return (
    <article>
      <header className="flow-root bg-cobalt text-paper">
        <div className="mx-auto max-w-7xl px-5 pt-36 pb-16 sm:px-8 sm:pt-44">
          <Link
            href="/projects"
            className="inline-block text-paper/75 underline-offset-4 hover:text-paper hover:underline"
          >
            {t('projects.backToProjects')}
          </Link>
          {project.category && (
            <p className="mt-8 w-max rounded-full bg-sunflower px-4 py-1.5 text-sm font-semibold text-indigo-ink">
              {project.category}
            </p>
          )}
          <h1 className="site-display mt-6 max-w-[16ch] text-[clamp(3.2rem,9vw,8.5rem)]">
            {project.title}
          </h1>
          {project.description && (
            <p className="mt-8 max-w-[60ch] text-lg leading-relaxed text-paper/85 sm:text-xl">
              {project.description}
            </p>
          )}

          <div className="mt-10 flex flex-wrap gap-3">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="pill pill-solid-sun"
              >
                {t('projects.viewLive')}
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="pill pill-ghost-light"
              >
                {t('projects.viewSource')}
              </a>
            )}
          </div>
        </div>

        {project.thumbnail_url && (
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <ParallaxImage
              src={project.thumbnail_url}
              alt={project.title}
              sizes="(max-width: 1280px) 100vw, 1216px"
              priority
              className="-mb-24 aspect-video rounded-[2rem] border-4 border-indigo-ink bg-paper shadow-[12px_12px_0_0_#1a1530] sm:-mb-40"
            />
          </div>
        )}
      </header>

      <div
        className={`mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32 ${project.thumbnail_url ? 'pt-40 sm:pt-56' : 'pt-24'}`}
      >
        {project.tech_stack && project.tech_stack.length > 0 && (
          <Reveal
            as="section"
            className="grid grid-cols-1 gap-6 border-t-2 border-indigo-ink py-10 lg:grid-cols-12"
          >
            <h2 className="site-display text-4xl lg:col-span-4">{t('projects.techStack')}</h2>
            <ul className="flex flex-wrap gap-2 lg:col-span-8">
              {project.tech_stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border-2 border-indigo-ink px-4 py-1.5 font-medium"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {project.challenge && (
          <Reveal
            as="section"
            className="grid grid-cols-1 gap-6 border-t-2 border-indigo-ink py-10 lg:grid-cols-12"
          >
            <h2 className="site-display text-4xl lg:col-span-4">{t('v3.project.challenge')}</h2>
            <p className="text-lg leading-relaxed whitespace-pre-line text-ink-soft lg:col-span-8">
              {project.challenge}
            </p>
          </Reveal>
        )}

        {project.solution && (
          <Reveal
            as="section"
            className="grid grid-cols-1 gap-6 border-t-2 border-indigo-ink py-10 lg:grid-cols-12"
          >
            <h2 className="site-display text-4xl lg:col-span-4">{t('v3.project.solution')}</h2>
            <p className="text-lg leading-relaxed whitespace-pre-line text-ink-soft lg:col-span-8">
              {project.solution}
            </p>
          </Reveal>
        )}

        {hasFeatures && (
          <Reveal as="section" className="border-t-2 border-indigo-ink pt-10">
            <h2 className="site-display mb-8 text-4xl">{t('v3.project.features')}</h2>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {project.key_features!.map((feature, i) => (
                <li
                  key={`${feature.title}-${i}`}
                  className={`rounded-[2rem] border-2 border-indigo-ink p-7 ${
                    ['bg-paper', 'bg-bubblegum', 'bg-sunflower'][i % 3]
                  }`}
                >
                  <h3 className="site-display text-2xl">{feature.title}</h3>
                  <p className="mt-3 leading-relaxed">{feature.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <div className="mt-16 flex flex-wrap gap-3">
          <Link href="/projects" className="pill pill-solid-ink">
            {t('v3.work.all')}
          </Link>
          <Link href="/contact" className="pill">
            {t('v3.nav.letsTalk')}
          </Link>
        </div>
      </div>
    </article>
  );
}
