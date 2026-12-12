import type { ReactNode } from 'react';
import Parallax from './Parallax';
import { Spark } from './Marquee';

type PageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
};

export default function PageHeader({ title, description, aside }: PageHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden bg-cobalt text-paper">
      <Parallax
        distance={-120}
        rotate={40}
        className="pointer-events-none absolute -right-16 bottom-0 -z-10 text-bubblegum/60"
      >
        <Spark className="h-48 w-48 sm:h-72 sm:w-72" />
      </Parallax>
      <Parallax
        distance={60}
        className="pointer-events-none absolute top-28 left-[55%] -z-10 text-sunflower/70"
      >
        <Spark className="h-10 w-10" />
      </Parallax>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pt-36 pb-16 sm:px-8 sm:pt-44 sm:pb-24 lg:grid-cols-12 lg:items-end">
        <div className={aside ? 'lg:col-span-8' : 'lg:col-span-12'}>
          <Parallax distance={-40}>
            <h1 className="site-display max-w-[14ch] text-[clamp(3.4rem,10vw,9rem)]">{title}</h1>
          </Parallax>
          {description && (
            <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-paper/85 sm:text-xl">
              {description}
            </p>
          )}
        </div>
        {aside && <div className="lg:col-span-4">{aside}</div>}
      </div>
    </header>
  );
}
