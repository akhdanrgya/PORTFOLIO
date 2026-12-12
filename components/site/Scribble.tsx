/** Hand-drawn SVG doodles. Paths use pathLength=1 so `.draw-path` can animate them. */

type DoodleProps = { className?: string; delay?: number; animate?: boolean };

function strokeProps(delay: number, animate: boolean) {
  return {
    pathLength: 1,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 3,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: animate ? 'draw-path' : undefined,
    style: animate ? { ['--draw-delay' as string]: `${delay}s` } : undefined,
  };
}

export function CurlyArrow({ className = '', delay = 0, animate = true }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden="true">
      <path
        d="M8 12c30-8 62 2 70 26 6 18-10 30-22 20-10-9 4-26 24-22 16 3 26 18 28 40"
        {...strokeProps(delay, animate)}
      />
      <path d="M96 64l12 14 8-17" {...strokeProps(delay + 0.6, animate)} />
    </svg>
  );
}

export function Underline({ className = '', delay = 0, animate = true }: DoodleProps) {
  return (
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M4 16c60-10 140-14 200-8 30 3 60 6 92-2" {...strokeProps(delay, animate)} />
    </svg>
  );
}

export function Circle({ className = '', delay = 0, animate = true }: DoodleProps) {
  return (
    <svg viewBox="0 0 200 90" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        d="M150 10C100 0 18 8 8 40c-8 28 60 44 120 40 50-4 70-24 60-44C178 14 120 6 70 14"
        {...strokeProps(delay, animate)}
      />
    </svg>
  );
}

export function Smiley({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="currentColor" />
      <circle cx="23" cy="26" r="4" fill="#1a1530" />
      <circle cx="41" cy="26" r="4" fill="#1a1530" />
      <path
        d="M19 38c6 9 20 9 26 0"
        fill="none"
        stroke="#1a1530"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
