'use client';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import type { TranslationKey } from '@/lib/translations';
import { contactLinks } from './Contact';

const footerNav: { href: string; labelKey: TranslationKey }[] = [
  { href: '/', labelKey: 'nav.home' },
  { href: '/about', labelKey: 'nav.about' },
  { href: '/skills', labelKey: 'nav.skills' },
  { href: '/projects', labelKey: 'nav.projects' },
  { href: '/contact', labelKey: 'nav.contact' },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="overflow-hidden bg-indigo-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <p className="max-w-[40ch] text-lg leading-relaxed text-paper/75 md:col-span-5">
            {t('footer.bio')}
          </p>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="mb-4 text-sm text-paper/50">{t('footer.navigation')}</h2>
            <ul className="flex flex-col gap-2">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-lg font-medium hover:text-sunflower">
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="mb-4 text-sm text-paper/50">{t('footer.getInTouch')}</h2>
            <ul className="flex flex-col gap-2">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="text-lg font-medium hover:text-sunflower"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-paper/20 py-6 text-sm text-paper/60">
          <p>
            © {new Date().getFullYear()} Akhdan Anargya Arisadi. {t('footer.rights')}
          </p>
          <p>
            {t('footer.builtWithPrefix')} <span className="text-bubblegum">♥</span>{' '}
            {t('footer.builtWith')}
          </p>
          <a href="#top" className="font-semibold text-paper hover:text-sunflower">
            {t('v3.footer.top')} ↑
          </a>
        </div>
      </div>

      <p
        className="site-display -mb-[0.1em] text-center text-[27vw] leading-[0.8] text-cobalt select-none"
        aria-hidden="true"
      >
        akhdan<span className="text-sunflower">.</span>
      </p>
    </footer>
  );
}
