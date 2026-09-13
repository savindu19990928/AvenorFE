import React from 'react';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { IMAGES, qualityCommitments } from '../../data/content';
import { getIcon } from '../../utils/iconMap';

export function QualitySection() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto grid max-w-container gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            title="What makes us different?"
            intro="Quality is at the heart of everything we do. Every garment is crafted with precision using premium materials and advanced manufacturing techniques to ensure exceptional comfort, durability and a professional finish." />
          
          <div className="mt-10 overflow-hidden rounded-sm">
            <img
              src={IMAGES.machinery}
              alt="An industrial sewing machine stitching the hem of a cotton t-shirt"
              className="h-64 w-full object-cover lg:h-80" />
            
          </div>
        </div>

        <div>
          <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-navy-700/60">
            Our commitment to quality
          </h3>
          <ul className="mt-6 divide-y divide-navy-800/10 border-t border-navy-800/10">
            {qualityCommitments.map((item, index) => {
              const Icon = getIcon(item.icon);
              return (
                <Reveal key={item.title} delay={index * 0.04}>
                  <li className="flex gap-5 py-7">
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-navy-800 text-gold-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="font-display text-2xl font-medium text-navy-900">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-navy-700/75">
                        {item.body}
                      </p>
                    </div>
                  </li>
                </Reveal>);

            })}
          </ul>
        </div>
      </div>
    </section>);

}