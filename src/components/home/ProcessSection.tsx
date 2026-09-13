import React from 'react';
import { Reveal } from '../ui/Reveal';
import { processSteps } from '../../data/content';

export function ProcessSection() {
  return (
    <section className="bg-navy-950 py-20 text-cream lg:py-28">
      <div className="mx-auto max-w-container px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem]">
            How an order moves
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-100/75">
            Four stages, with a clear sign-off point before anything goes into
            bulk production — so there are no surprises on delivery day.
          </p>
        </div>

        <ol className="mt-14 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {processSteps.map((item, index) =>
          <Reveal key={item.step} delay={index * 0.06} className="h-full">
              <li className="relative flex h-full flex-col lg:pr-8">
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400/50 font-display text-lg text-gold-400">
                    {index + 1}
                  </span>
                  <span className="h-px flex-1 bg-cream/15" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium">
                  {item.step}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-navy-100/70">
                  {item.body}
                </p>
              </li>
            </Reveal>
          )}
        </ol>
      </div>
    </section>);

}