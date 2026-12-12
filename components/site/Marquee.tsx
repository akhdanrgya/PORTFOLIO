import type { ReactNode } from 'react';

type MarqueeProps = {
  items: ReactNode[];
  reverse?: boolean;
  speedSeconds?: number;
  className?: string;
  separator?: ReactNode;
};

export default function Marquee({
  items,
  reverse = false,
  speedSeconds = 32,
  className = '',
  separator = <Spark />,
}: MarqueeProps) {
  const row = (hidden: boolean) => (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="px-6 whitespace-nowrap sm:px-8">{item}</span>
          {separator}
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee ${className}`}
      data-reverse={reverse}
      style={{ ['--marquee-speed' as string]: `${speedSeconds}s` }}
    >
      {row(false)}
      {row(true)}
    </div>
  );
}

export function Spark({ className = 'h-6 w-6 sm:h-8 sm:w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`shrink-0 ${className}`} aria-hidden="true">
      <path
        d="M16 0c1.2 8.6 7.4 14.8 16 16-8.6 1.2-14.8 7.4-16 16-1.2-8.6-7.4-14.8-16-16C8.6 14.8 14.8 8.6 16 0Z"
        fill="currentColor"
      />
    </svg>
  );
}
