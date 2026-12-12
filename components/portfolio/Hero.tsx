'use client';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import type { About } from '@/lib/supabase';
import { useLanguage } from '@/lib/LanguageContext';
import { useIntroReady } from '@/components/site/IntroContext';
import { CurlyArrow, Smiley } from '@/components/site/Scribble';
import { Spark } from '@/components/site/Marquee';

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero({ about }: { about: About | null }) {
  const { t } = useLanguage();
  const ready = useIntroReady();
  const reduceMotion = useReducedMotion();
  const constraintsRef = useRef<HTMLElement>(null);

  const lines = [t('v3.hero.line1'), t('v3.hero.line2'), t('v3.hero.line3')];
  const play = ready ? 'shown' : 'hidden';

  // Scroll parallax: each layer leaves the hero at its own speed to fake depth.
  const { scrollYProgress } = useScroll({
    target: constraintsRef,
    offset: ['start start', 'end start'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const depth = (px: number) => (reduceMotion ? 0 : px);
  const contentY = useTransform(progress, [0, 1], [0, depth(220)]);
  const contentOpacity = useTransform(progress, [0, 0.8], [1, reduceMotion ? 1 : 0.15]);
  const stickerY = useTransform(progress, [0, 1], [0, depth(-320)]);
  const stickerRotate = useTransform(progress, [0, 1], [0, depth(14)]);
  const smileyY = useTransform(progress, [0, 1], [0, depth(-520)]);
  const farY = useTransform(progress, [0, 1], [0, depth(120)]);
  const midY = useTransform(progress, [0, 1], [0, depth(-180)]);

  return (
    <section
      ref={constraintsRef}
      id="hero"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-cobalt text-paper"
    >
      {/* Background depth layers */}
      <motion.div
        className="pointer-events-none absolute -top-24 -left-24 -z-10 h-[28rem] w-[28rem] rounded-full border-[3px] border-paper/15"
        style={{ y: farY }}
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none absolute right-[38%] bottom-[8%] -z-10 text-bubblegum/70"
        style={{ y: midY }}
        aria-hidden="true"
      >
        <Spark className="h-16 w-16 sm:h-24 sm:w-24" />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute top-[22%] left-[46%] -z-10 hidden text-sunflower/60 lg:block"
        style={{ y: farY }}
        aria-hidden="true"
      >
        <Spark className="h-8 w-8" />
      </motion.div>

      <motion.div
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-32 pb-12 sm:px-8 lg:pt-36"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.p
          className="mb-8 inline-flex w-max items-center gap-2.5 rounded-full bg-paper/10 px-4 py-2 text-sm font-medium ring-1 ring-paper/30 backdrop-blur"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={play === 'shown' ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sunflower opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sunflower" />
          </span>
          {t('v3.hero.available')}
        </motion.p>

        <h1 className="site-display max-w-[13ch] text-[clamp(3.4rem,11vw,10.5rem)]">
          <span className="sr-only">{lines.join(' ')}</span>
          {lines.map((line, i) => (
            <span
              key={`${line}-${i}`}
              className="block overflow-hidden pb-[0.06em]"
              aria-hidden="true"
            >
              <motion.span
                className="block"
                initial={reduceMotion ? false : { y: '105%' }}
                animate={play === 'shown' ? { y: 0 } : undefined}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.09, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={play === 'shown' ? { opacity: 1 } : undefined}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          <p className="max-w-[46ch] text-lg leading-relaxed text-paper/85 sm:text-xl">
            {about?.tagline || t('hero.tagline')}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="#work" className="pill pill-solid-sun">
              {t('v3.hero.seeWork')}
            </Link>
            <Link href="/contact" className="pill pill-ghost-light">
              {t('v3.hero.startProject')}
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* Draggable stickers — purely playful, hidden from assistive tech */}
      <motion.div
        className="pointer-events-none absolute top-[18%] right-[4%] hidden w-[min(26vw,340px)] lg:block"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.6, rotate: -20 }}
        animate={play === 'shown' ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
        transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.5 }}
        style={{ y: stickerY }}
        aria-hidden="true"
      >
        <motion.div style={{ rotate: stickerRotate }}>
          <motion.div
            drag
            dragConstraints={constraintsRef}
            dragSnapToOrigin
            dragElastic={0.4}
            whileDrag={{ scale: 1.05, rotate: 4, cursor: 'grabbing' }}
            className="sticker-wobble pointer-events-auto relative aspect-[4/5] cursor-grab overflow-hidden rounded-[2rem] border-[6px] border-paper bg-bubblegum shadow-[10px_10px_0_0_#1a1530] [--tilt:-6deg]"
            style={{ rotate: -6 }}
          >
            {about?.profile_photo_url ? (
              <Image
                src={about.profile_photo_url}
                alt=""
                fill
                sizes="340px"
                className="pointer-events-none object-cover"
                priority
                draggable={false}
              />
            ) : (
              <span className="site-display absolute inset-0 flex items-center justify-center text-8xl text-indigo-ink">
                AA
              </span>
            )}
          </motion.div>
          <div className="absolute -bottom-24 -left-28 flex items-end gap-1 text-sunflower">
            {ready && <CurlyArrow className="h-20 w-24 -scale-x-100 rotate-180" delay={0.9} />}
            <span className="site-hand -mb-6 -rotate-6 text-4xl">{t('v3.hero.note')}</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute right-[8%] bottom-[14%] hidden h-20 w-20 md:block lg:top-[15%] lg:right-[25%] lg:bottom-auto"
        style={{ y: smileyY }}
      >
        <motion.div
          drag
          dragConstraints={constraintsRef}
          dragElastic={0.5}
          whileDrag={{ scale: 1.15 }}
          className="h-full w-full cursor-grab text-sunflower active:cursor-grabbing"
          initial={reduceMotion ? false : { scale: 0 }}
          animate={play === 'shown' ? { scale: 1, rotate: 12 } : undefined}
          transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.8 }}
          aria-hidden="true"
        >
          <Smiley className="h-full w-full" />
        </motion.div>
      </motion.div>

      <a
        href="#work"
        className="mx-auto mb-6 flex flex-col items-center gap-1 text-sm font-medium text-paper/70 transition-colors hover:text-paper"
      >
        {t('v3.hero.scroll')}
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 animate-bounce motion-reduce:animate-none"
          aria-hidden="true"
        >
          <path
            d="m6 9 6 6 6-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </section>
  );
}
