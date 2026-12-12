'use client';
import Image from 'next/image';
import type { Certification } from '@/lib/supabase';
import { useLanguage } from '@/lib/LanguageContext';
import Parallax from '@/components/site/Parallax';
import Reveal from '@/components/site/Reveal';

export default function Certifications({ certifications }: { certifications: Certification[] }) {
  const { locale, t } = useLanguage();

  if (certifications.length === 0) return null;

  const formatDate = (dateStr: string | null) =>
    dateStr
      ? new Date(dateStr).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-US', {
          month: 'short',
          year: 'numeric',
        })
      : null;

  return (
    <section id="certifications" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <Parallax axis="x" distance={-64}>
        <h2 className="site-display mb-14 text-[clamp(3rem,8vw,7rem)]">{t('v3.certs.title')}</h2>
      </Parallax>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => {
          const date = formatDate(cert.issue_date);
          const body = (
            <>
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-indigo-ink bg-paper">
                {cert.image_url ? (
                  <Image
                    src={cert.image_url}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-contain p-1.5"
                  />
                ) : (
                  <span className="site-display text-xl" aria-hidden="true">
                    {cert.issuer.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="site-display text-2xl">{cert.issuer}</p>
                <h3 className="mt-1 leading-snug font-medium">{cert.title}</h3>
                {date && <p className="mt-2 text-sm text-ink-soft">{date}</p>}
              </div>
            </>
          );
          const tint = [
            'hover:bg-bubblegum',
            'hover:bg-sunflower',
            'hover:bg-cobalt hover:text-paper',
          ][i % 3];

          return (
            <Reveal as="li" key={cert.id} delay={(i % 3) * 0.1}>
              <Parallax distance={[40, -40, 80][i % 3]} className="h-full">
                {cert.cert_url ? (
                  <a
                    href={cert.cert_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex h-full items-start gap-4 rounded-3xl border-2 border-indigo-ink p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#1a1530] ${tint}`}
                  >
                    {body}
                    <span className="sr-only">{t('certifications.view')}</span>
                  </a>
                ) : (
                  <div className="flex h-full items-start gap-4 rounded-3xl border-2 border-indigo-ink p-6">
                    {body}
                  </div>
                )}
              </Parallax>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
