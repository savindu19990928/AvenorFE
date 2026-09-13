import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../ui/Reveal';
import { IMAGES, whyChooseUs } from '../../data/content';
import { getIcon } from '../../utils/iconMap';

export function WhyChooseUs() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-800 text-cream">
      <img
        src={IMAGES.printing}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.14]" />
      
      <div className="mx-auto grid max-w-container gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-28">
        <div>
          <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem]">
            Why choose us
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-navy-100/75">
            Four things decide whether a garment order succeeds. We hold all four
            at once, on every run — from a 50-piece event order to a repeat
            wholesale contract.
          </p>
          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-gold-400 transition-colors duration-200 ease-brand hover:text-gold-300">
            
            More about our process
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid gap-x-12 sm:grid-cols-2">
          {whyChooseUs.map((item, index) => {
            const Icon = getIcon(item.icon);
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <li className="border-t border-cream/15 py-7">
                  <Icon className="h-6 w-6 text-gold-400" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl font-medium">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-navy-100/70">
                    {item.body}
                  </p>
                </li>
              </Reveal>);

          })}
        </ul>
      </div>
    </section>);

}