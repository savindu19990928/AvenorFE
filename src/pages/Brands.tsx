import React from 'react';
import { ArrowUpRightIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { BrandPanel } from '../components/brands/BrandPanel';
import { BrandMark } from '../components/brands/BrandMark';
import { Reveal } from '../components/ui/Reveal';
import { CtaBanner } from '../components/home/CtaBanner';
import { brands, brandsIntro } from '../data/content';

const comparison = [
{
  label: 'What it is',
  values: [
  'Quality promotional and custom-made T-shirts',
  'Affordable promotional T-shirts',
  'Our own ready-to-market clothing collections']

},
{
  label: 'Made for',
  values: [
  'Businesses, organisations, events, schools, teams',
  'Large groups and budget-conscious campaigns',
  'Shops, boutiques and distributors']

},
{
  label: 'Customisation',
  values: [
  'Full custom — screen print, DTG, embroidery',
  'Simple, fast customisation on standard options',
  'Collection styles, or private label on request']

},
{
  label: 'Priority',
  values: [
  'Quality, clean finishing, dependable production',
  'Competitive pricing without dropping quality',
  'Retail-ready styles and consistent repeat supply']

},
{
  label: 'Packing',
  values: [
  'Sorted by size, name or department',
  'Sorted by size in bulk cartons',
  'Retail-ready folded and poly-bagged']

}];


export function Brands() {
  return (
    <>
      <PageHero
        eyebrow="Our brands"
        title="Three brands. One apparel standard."
        intro={brandsIntro} />
      

      <section className="border-b border-navy-800/10 bg-white py-10">
        <ul className="mx-auto grid max-w-container gap-8 px-6 sm:grid-cols-3">
          {brands.map((brand) =>
          <li key={brand.slug} className="flex items-center gap-4">
              <BrandMark brand={brand} />
              <div>
                <p className="font-brand text-sm font-semibold uppercase tracking-[0.08em] text-navy-900">
                  {brand.name}
                </p>
                <p className="mt-1 text-xs leading-snug text-navy-700/65">
                  {brand.tagline}
                </p>
                {brand.website ?
              <a
                href={brand.website}
                target="_blank"
                rel="noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-gold-600 transition-colors duration-200 ease-brand hover:text-navy-900">
                
                    {brand.websiteLabel}
                    <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </a> :
              null}
              </div>
            </li>
          )}
        </ul>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-container space-y-20 px-6 lg:space-y-28">
          {brands.map((brand, index) =>
          <Reveal key={brand.slug}>
              <BrandPanel brand={brand} flipped={index % 2 === 1} showBestFor />
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-navy-900 py-20 text-cream lg:py-28">
        <div className="mx-auto max-w-container px-6">
          <h2 className="max-w-2xl font-display text-3xl font-medium leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem]">
            Which brand fits your order?
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-100/75">
            Not sure where you belong? Send one inquiry — we will route it to the
            right team.
          </p>

          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <caption className="sr-only">
                Comparison of Zevora Custom, Mahsa.Ts and Gemora Clothing
              </caption>
              <thead>
                <tr className="border-b border-cream/20">
                  <th scope="col" className="w-[19%] py-4 pr-6 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-cream/50">
                    &nbsp;
                  </th>
                  {brands.map((brand) =>
                  <th
                    key={brand.slug}
                    scope="col"
                    className="w-[27%] py-4 pr-6 font-brand text-lg font-semibold uppercase tracking-[0.08em] text-gold-400 last:pr-0">
                    
                      {brand.name}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) =>
                <tr key={row.label} className="border-b border-cream/10 align-top">
                    <th scope="row" className="py-5 pr-6 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-cream/50">
                      {row.label}
                    </th>
                    {row.values.map((value, index) =>
                  <td
                    key={`${row.label}-${index}`}
                    className="py-5 pr-6 text-[0.9375rem] text-cream/85 last:pr-0">
                    
                        {value}
                      </td>
                  )}
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready for a price?"
        body="Choose promotional or wholesale on the form and send us your quantity — we reply with an itemised quotation and a delivery date." />
      
    </>);

}