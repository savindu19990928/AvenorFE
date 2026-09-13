import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { BrandPanel } from '../components/brands/BrandPanel';
import { Reveal } from '../components/ui/Reveal';
import { CtaBanner } from '../components/home/CtaBanner';
import { brands } from '../data/content';

const comparison = [
{ label: 'Service model', zevora: 'Custom, made to your artwork', gemora: 'Ready-to-sell stock supply' },
{ label: 'Typical customer', zevora: 'Businesses, events, teams, schools', gemora: 'Shops, boutiques, distributors' },
{ label: 'Minimum order', zevora: '50 pieces per design', gemora: '300 pieces' },
{ label: 'Branding', zevora: 'Screen print, DTG, embroidery', gemora: 'Blank, pre-printed or private label' },
{ label: 'Lead time', zevora: '10–14 days (express from 5)', gemora: '14–21 days for full size curves' },
{ label: 'Packing', zevora: 'Sorted by size, name or department', gemora: 'Retail-ready folded and poly-bagged' }];


export function Brands() {
  return (
    <>
      <PageHero
        eyebrow="Our brands"
        title="Zevora for custom. Gemora for wholesale."
        intro="Two brands, two service models, one factory standard. Both are manufactured by Avenor Apparel on the same Japanese lines, with the same cotton yarn, the same Italian inks and the same final inspection." />
      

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
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                Comparison of Zevora Apparel and Gemora Apparel services
              </caption>
              <thead>
                <tr className="border-b border-cream/20">
                  <th scope="col" className="w-1/4 py-4 pr-6 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-cream/50">
                    &nbsp;
                  </th>
                  <th scope="col" className="w-[37.5%] py-4 pr-6 font-display text-2xl font-medium text-gold-400">
                    Zevora Apparel
                  </th>
                  <th scope="col" className="w-[37.5%] py-4 font-display text-2xl font-medium text-gold-400">
                    Gemora Apparel
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) =>
                <tr key={row.label} className="border-b border-cream/10 align-top">
                    <th scope="row" className="py-5 pr-6 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-cream/50">
                      {row.label}
                    </th>
                    <td className="py-5 pr-6 text-[0.9375rem] text-cream/85">{row.zevora}</td>
                    <td className="py-5 text-[0.9375rem] text-cream/85">{row.gemora}</td>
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