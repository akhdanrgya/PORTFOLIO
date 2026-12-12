'use client';
import { useState, type FormEvent } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { CurlyArrow } from '@/components/site/Scribble';
import Reveal from '@/components/site/Reveal';

const EMAIL = 'akhdan.anargya@gmail.com';

export const contactLinks = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'GitHub', value: 'github.com/akhdanrgya', href: 'https://github.com/akhdanrgya' },
  {
    label: 'LinkedIn',
    value: 'in/akhdan-anargya-arisadi',
    href: 'https://linkedin.com/in/akhdan-anargya-arisadi-b67100270/',
  },
  { label: 'Instagram', value: '@akhdananargya', href: 'https://instagram.com/akhdananargya' },
  { label: 'GokilTech', value: 'gokiltech.com', href: 'https://gokiltech.com' },
] as const;

type FormState = { name: string; email: string; subject: string; message: string };

const inputClass =
  'w-full rounded-2xl border-2 border-paper/40 bg-transparent px-5 py-4 text-lg text-paper placeholder:text-paper/45 transition-colors focus:border-sunflower focus:outline-none';

export default function Contact({ asPage = false }: { asPage?: boolean }) {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });

  const update = (key: keyof FormState) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = form.subject.trim() || `Hello from ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const Heading = asPage ? 'h1' : 'h2';

  return (
    <section
      id="contact"
      className={`relative overflow-hidden bg-cobalt text-paper ${asPage ? 'pt-36 sm:pt-44' : 'pt-24 sm:pt-32'}`}
    >
      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32">
        <Heading className="site-display max-w-[12ch] text-[clamp(3.4rem,10vw,9rem)]">
          {t('v3.contact.title')}
        </Heading>
        <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-paper/85 sm:text-xl">
          {t('contact.desc')}
        </p>

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field id="name" label={t('contact.formName')}>
                  <input
                    id="name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => update('name')(e.target.value)}
                    className={inputClass}
                  />
                </Field>
                <Field id="email" label={t('contact.formEmail')}>
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => update('email')(e.target.value)}
                    className={inputClass}
                  />
                </Field>
              </div>
              <Field id="subject" label={t('contact.formSubject')}>
                <input
                  id="subject"
                  value={form.subject}
                  onChange={(e) => update('subject')(e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field id="message" label={t('contact.formMessage')}>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => update('message')(e.target.value)}
                  className={`${inputClass} resize-y`}
                />
              </Field>
              <div className="mt-2 flex flex-wrap items-center gap-4">
                <button type="submit" className="pill pill-solid-sun pill-lg">
                  {t('v3.contact.send')}
                </button>
                <p className="text-sm text-paper/70">{t('v3.contact.hint')}</p>
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.15} className="relative lg:col-span-5">
            <h3 className="mb-4 text-lg font-semibold text-paper/70">{t('v3.contact.details')}</h3>
            <ul className="border-t-2 border-paper/30">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="group flex items-baseline justify-between gap-4 border-b-2 border-paper/30 py-5 transition-colors hover:text-sunflower"
                  >
                    <span className="site-display text-3xl">{link.label}</span>
                    <span className="truncate text-paper/70 transition-colors group-hover:text-sunflower">
                      {link.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div
              className="pointer-events-none absolute -top-16 right-0 hidden items-center gap-2 text-sunflower lg:flex"
              aria-hidden="true"
            >
              <span className="site-hand rotate-6 text-3xl">{t('v3.contact.note')}</span>
              <CurlyArrow className="h-16 w-20 rotate-90" animate={false} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-paper/80">
        {label}
      </label>
      {children}
    </div>
  );
}
