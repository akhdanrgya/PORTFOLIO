'use client';
import { useRef, type ReactNode } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type UseScrollOptions,
} from 'framer-motion';

type Axis = 'y' | 'x';

type ParallaxProps = {
  children: ReactNode;
  /**
   * How far the element drifts while it crosses the viewport, in px.
   * Positive moves against the scroll (feels further away), negative moves with it (feels closer).
   */
  distance?: number;
  axis?: Axis;
  rotate?: number;
  className?: string;
};

/**
 * Scroll-linked parallax stays on even with the OS "reduce motion" setting: it only moves while
 * the visitor scrolls (the owner asked for it to always show). Autoplaying motion still respects it.
 */

/** Smoothed 0→1 progress of an element travelling from the bottom to the top of the viewport. */
export function useElementProgress<T extends HTMLElement>(
  offset: UseScrollOptions['offset'] = ['start end', 'end start'],
): { ref: React.RefObject<T | null>; progress: MotionValue<number> } {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return { ref, progress };
}

export default function Parallax({
  children,
  distance = 120,
  axis = 'y',
  rotate = 0,
  className = '',
}: ParallaxProps) {
  const { ref, progress } = useElementProgress<HTMLDivElement>();
  const shift = useTransform(progress, [0, 1], [distance, -distance]);
  const spin = useTransform(progress, [0, 1], [-rotate, rotate]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ [axis]: shift, rotate: rotate ? spin : undefined, willChange: 'transform' }}
    >
      {children}
    </motion.div>
  );
}
