import type { ReactNode } from 'react';

type PageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
};

export default function PageHeader({ title, description, aside }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden bg-cobalt text-paper">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pt-36 pb-16 sm:px-8 sm:pt-44 sm:pb-24 lg:grid-cols-12 lg:items-end">
        <div className={aside ? 'lg:col-span-8' : 'lg:col-span-12'}>
          <h1 className="site-display max-w-[14ch] text-[clamp(3.4rem,10vw,9rem)]">{title}</h1>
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
