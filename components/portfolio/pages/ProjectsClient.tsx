'use client';
import { useLanguage } from '@/lib/LanguageContext';
import type { Project } from '@/lib/supabase';
import PageHeader from '@/components/site/PageHeader';
import Projects from '@/components/portfolio/Projects';

export default function ProjectsClient({ projects }: { projects: Project[] }) {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader title={t('projects.portfolio')} description={t('projects.desc')} />
      <Projects projects={projects} showViewAll={false} headingless />
    </>
  );
}
