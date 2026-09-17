import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import { BrandMark } from '../brands/BrandMark';
import { brands } from '../../data/content';

export function BrandLogos() {
  return (
    <section className="border-y border-cream/10 bg-navy-950 py-14 text-cream">
      <div className="mx-auto flex max-w-container flex-col gap-10 px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xs">
          <h2 className="font-display text-2xl font-medium leading-tight sm:text-3xl">
            Three brands, one standard
          </h2>
          <Link
            to="/brands"
            className="mt-4 inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-gold-400 transition-colors duration-200 ease-brand hover:text-gold-300">
            
            Explore the brands
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid flex-1 gap-8 sm:grid-cols-3 lg:max-w-2xl">
          {brands.map((brand) =>
          <li key={brand.slug} className="flex items-center gap-4">
              <BrandMark brand={brand} tone="dark" />
              <div>
                <p className="font-brand text-sm font-semibold uppercase tracking-[0.1em] text-cream">
                  {brand.name}
                </p>
                <p className="mt-1 text-xs leading-snug text-cream/55">
                  {brand.tagline}
                </p>
                {brand.website ?
              <a
                href={brand.website}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-gold-400 transition-colors duration-200 ease-brand hover:text-gold-300">
                
                    {brand.websiteLabel}
                    <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </a> :
              null}
              </div>
            </li>
          )}
        </ul>
      </div>
    </section>);

}