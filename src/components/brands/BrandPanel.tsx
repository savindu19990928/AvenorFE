import React from 'react';
import { ArrowUpRightIcon, CheckIcon } from 'lucide-react';
import { ButtonLink } from '../ui/Button';
import { BrandMark } from './BrandMark';
import type { BrandInfo } from '../../data/content';

interface BrandPanelProps {
  brand: BrandInfo;
  flipped?: boolean;
  showBestFor?: boolean;
}

export function BrandPanel({ brand, flipped = false, showBestFor = false }: BrandPanelProps) {
  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={flipped ? 'lg:order-2' : ''}>
        <div className="overflow-hidden rounded-sm">
          <img
            src={brand.image}
            alt={`${brand.name} — ${brand.tagline}`}
            className="h-72 w-full object-cover sm:h-96 lg:h-[460px]" />
          
        </div>
      </div>

      <div className={flipped ? 'lg:order-1' : ''}>
        <div className="flex items-center gap-4">
          <BrandMark brand={brand} />
          <div>
            <h3 className="font-brand text-2xl font-semibold uppercase tracking-[0.08em] text-navy-900 sm:text-[1.75rem]">
              {brand.name}
            </h3>
            <p className="mt-1 font-display text-lg text-navy-700/70">
              {brand.tagline}
            </p>
          </div>
        </div>

        {brand.website ?
        <a
          href={brand.website}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 border-b border-gold-500/60 pb-0.5 text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-navy-900 transition-colors duration-200 ease-brand hover:border-gold-600 hover:text-gold-600">
          
            Visit {brand.websiteLabel}
            <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
          </a> :
        null}

        <p className="mt-6 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-600">
          {brand.focus}
        </p>

        <p className="mt-4 text-base leading-relaxed text-navy-700/80">
          {brand.summary}
        </p>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {brand.offerings.map((offering) =>
          <li key={offering} className="flex items-start gap-2.5 text-[0.9375rem] text-navy-800">
              <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
              <span>{offering}</span>
            </li>
          )}
        </ul>

        {showBestFor ?
        <div className="mt-8 border-t border-navy-800/10 pt-6">
            <h4 className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-navy-700/60">
              Best suited for
            </h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {brand.bestFor.map((item) =>
            <li
              key={item}
              className="rounded-sm border border-navy-800/15 px-3 py-1.5 text-[0.8125rem] text-navy-700">
              
                  {item}
                </li>
            )}
            </ul>
          </div> :
        null}

        <ButtonLink to="/contact" variant="outlineDark" className="mt-9">
          Contact Us
        </ButtonLink>
      </div>
    </article>);

}