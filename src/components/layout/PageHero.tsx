import React from 'react';

interface PageHeroProps {
  title: string;
  intro: string;
  eyebrow?: string;
}

export function PageHero({ title, intro, eyebrow }: PageHeroProps) {
  return (
    <section className="bg-navy-900 text-cream">
      <div className="mx-auto max-w-container px-6 py-16 lg:py-24">
        <div className="max-w-3xl">
          {eyebrow ?
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-gold-400">
              {eyebrow}
            </p> :
          null}
          <h1 className="mt-4 font-display text-4xl font-medium leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-100/80 sm:text-lg">
            {intro}
          </p>
        </div>
      </div>
    </section>);

}