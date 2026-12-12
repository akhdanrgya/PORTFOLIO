'use client';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before playing, handy for staggering siblings. */
  delay?: number;
  /** Starting blur in px. */
  blur?: number;
  as?: 'div' | 'li' | 'article' | 'section';
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Blur + fade in the first time the element scrolls into view.
 * With OS reduce-motion on, MotionConfig drops the y offset but the blur/fade still plays.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  blur = 14,
  as = 'div',
}: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, filter: `blur(${blur}px)`, y: 28 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0, transitionEnd: { filter: 'none' } }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}
