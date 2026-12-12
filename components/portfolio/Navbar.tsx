'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import type { TranslationKey } from '@/lib/translations';

const navLinks: { href: string; labelKey: TranslationKey }[] = [
  { href: '/', labelKey: 'nav.home' },
  { href: '/about', labelKey: 'nav.about' },
  { href: '/skills', labelKey: 'nav.skills' },
  { href: '/projects', labelKey: 'nav.projects' },
  { href: '/contact', labelKey: 'nav.contact' },
];

function isActivePath(pathname: string, href: string): boolean {
  return pathname === href || (href !== '/' && pathname.startsWith(href));
}

export default function Navbar() {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the overlay on route change and lock page scroll while it is open.
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const solid = scrolled && !menuOpen;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Main"
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            solid
              ? 'bg-paper text-indigo-ink shadow-[0_6px_0_0_#1a1530] ring-2 ring-indigo-ink'
              : menuOpen
                ? 'text-indigo-ink'
                : 'text-paper'
          }`}
        >
          <Link
            href="/"
            className="site-display text-2xl tracking-tight sm:text-[1.7rem]"
            aria-label="Akhdan Anargya, home"
          >
            akhdan<span className="text-sunflower">.</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${
                      active
                        ? solid
                          ? 'bg-indigo-ink text-paper'
                          : 'bg-paper text-cobalt'
                        : solid
                          ? 'hover:bg-indigo-ink/10'
                          : 'hover:bg-paper/15'
                    }`}
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleLocale}
              className="rounded-full px-3 py-2 text-sm font-semibold tabular-nums transition-colors hover:bg-current/10"
              aria-label={locale === 'en' ? 'Ganti ke Bahasa Indonesia' : 'Switch to English'}
            >
              <span className={locale === 'en' ? '' : 'opacity-50'}>EN</span>
              <span className="mx-1 opacity-40">/</span>
              <span className={locale === 'id' ? '' : 'opacity-50'}>ID</span>
            </button>

            <span className="hidden sm:inline-flex">
              <Link href="/contact" className="pill pill-solid-sun pill-sm">
                {t('v3.nav.letsTalk')}
              </Link>
            </span>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="rounded-full border-2 border-current px-4 py-2 text-sm font-semibold lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? t('v3.nav.close') : t('v3.nav.menu')}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-sunflower px-6 pb-10 text-indigo-ink lg:hidden"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActivePath(pathname, link.href) ? 'page' : undefined}
                    className="site-display block text-[15vw] leading-[1] aria-[current=page]:text-cobalt"
                  >
                    {t(link.labelKey)}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link href="/contact" className="pill pill-solid-ink mt-8 self-start">
              {t('v3.nav.letsTalk')}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
