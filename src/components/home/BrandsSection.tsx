import React from 'react';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { BrandPanel } from '../brands/BrandPanel';
import { brands } from '../../data/content';

export function BrandsSection() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-container px-6">
        <SectionHeading
          title="Two brands, one factory standard"
          intro="Avenor Apparel manufactures under two names so each type of customer gets the right service model — while both share the same yarn, machinery, inks and inspection standard." />
        

        <div className="mt-16 space-y-20 lg:space-y-28">
          {brands.map((brand, index) =>
          <Reveal key={brand.slug}>
              <BrandPanel brand={brand} flipped={index % 2 === 1} />
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}