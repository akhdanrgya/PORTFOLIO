'use client';
import Image from 'next/image';
import { motion, useReducedMotion, useTransform } from 'framer-motion';
import { useElementProgress } from './Parallax';

type ParallaxImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

/** Image that slides inside its frame while scrolling. The frame needs a fixed aspect ratio. */
export default function ParallaxImage({
  src,
  alt,
  sizes,
  className = '',
  priority,
}: ParallaxImageProps) {
  const reduceMotion = useReducedMotion();
  const { ref, progress } = useElementProgress<HTMLDivElement>();
  const y = useTransform(progress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-8%', '8%']);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div className="absolute inset-[-10%_0]" style={{ y }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover object-top"
          priority={priority}
        />
      </motion.div>
    </div>
  );
}
