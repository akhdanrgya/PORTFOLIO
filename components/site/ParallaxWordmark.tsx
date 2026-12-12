'use client';
import { motion, useTransform } from 'framer-motion';
import { useElementProgress } from './Parallax';

/** Giant footer wordmark that rises into place as the page bottom comes into view. */
export default function ParallaxWordmark() {
  const { ref, progress } = useElementProgress<HTMLDivElement>(['start end', 'end end']);
  const y = useTransform(progress, [0, 1], ['70%', '0%']);
  const scale = useTransform(progress, [0, 1], [0.75, 1]);

  return (
    <div ref={ref} className="overflow-hidden" aria-hidden="true">
      <motion.p
        className="site-display -mb-[0.1em] origin-bottom text-center text-[27vw] leading-[0.8] text-cobalt select-none"
        style={{ y, scale }}
      >
        akhdan<span className="text-sunflower">.</span>
      </motion.p>
    </div>
  );
}
