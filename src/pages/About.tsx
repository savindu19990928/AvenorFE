import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { DirectorsSection } from '../components/about/DirectorsSection';
import { CtaBanner } from '../components/home/CtaBanner';
import {
  IMAGES,
  capabilities,
  mission,
  values,
  vision,
  whoWeAre } from
'../data/content';
import { getIcon } from '../utils/iconMap';

const materials = [
{
  title: 'The yarn',
  body: 'We use the finest quality cotton yarn rather than the cheapest available lot. It costs more per kilo, and it is why our garments stay soft, breathable and dimensionally stable instead of going stiff and shrinking.'
},
{
  title: 'The inks',
  body: 'Premium Italian printing inks hold their density and colour after repeated washing. Fine line work and light-on-dark prints stay sharp, which matters when the print carries a brand mark.'
},
{
  title: 'The finishing',
  body: 'Stitching, sizing and shade are checked before anything is packed. Consistent finishing is what lets a customer reorder next season and receive the same garment they received last time.'
}];


export function About() {
  return (
    <>
      <PageHero
        eyebrow="About Avenor Apparel"
        title="Built around quality, consistency and creating clothing for different needs."
        intro="Avenor Apparel PVT (LTD) brings together promotional apparel, custom T-shirts and ready-to-market fashion collections through three brands — Zevora Apparel, Gemora Clothing and Mahsa.Ts." />
      

      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto grid max-w-container items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]">
              Who we are
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-navy-700/80">
              {whoWeAre.map((paragraph) =>
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              )}
            </div>

            <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-navy-800/10 pt-8 sm:grid-cols-2">
              {capabilities.map((item) =>
              <div key={item.label}>
                  <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-navy-700/55">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-2xl text-navy-900">
                    {item.value}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="overflow-hidden rounded-sm">
            <img
              src={IMAGES.packing}
              alt="Finished cotton garments being inspected and packed"
              className="h-80 w-full object-cover lg:h-[560px]" />
            
          </div>
        </div>
      </section>

      <section className="bg-navy-900 text-cream">
        <div className="mx-auto max-w-container px-6 py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="lg:border-r lg:border-cream/15 lg:pr-20">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-gold-400">
                {vision.title}
              </p>
              <p className="mt-6 font-display text-3xl font-light leading-[1.25] text-cream sm:text-4xl">
                {vision.body}
              </p>
            </div>
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-gold-400">
                {mission.title}
              </p>
              <p className="mt-6 font-display text-3xl font-light leading-[1.25] text-cream sm:text-4xl">
                {mission.body}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-container px-6">
          <h2 className="max-w-2xl font-display text-3xl font-medium leading-[1.1] tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]">
            What we hold ourselves to
          </h2>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-3">
            {values.map((value, index) => {
              const Icon = getIcon(value.icon);
              return (
                <Reveal key={value.title} delay={index * 0.05}>
                  <li className="border-t border-navy-800/15 pt-6">
                    <Icon className="h-6 w-6 text-gold-600" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-2xl font-medium text-navy-900">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-navy-700/75">
                      {value.body}
                    </p>
                  </li>
                </Reveal>);

            })}
          </ul>
        </div>
      </section>

      <DirectorsSection />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-container items-start gap-14 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="overflow-hidden rounded-sm lg:sticky lg:top-32">
            <img
              src={IMAGES.printing}
              alt="Squeegee pulling ink across a screen onto a cotton t-shirt"
              className="h-72 w-full object-cover lg:h-[460px]" />
            
          </div>
          <div>
            <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]">
              The three things we never cut
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-700/75">
              Cost can be managed in a hundred places. These are not among them.
            </p>
            <ul className="mt-10 divide-y divide-navy-800/10 border-t border-navy-800/10">
              {materials.map((item) =>
              <li key={item.title} className="py-7">
                  <h3 className="font-display text-2xl font-medium text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-navy-700/75">
                    {item.body}
                  </p>
                </li>
              )}
            </ul>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's talk about your next order."
        body="Whether it is custom apparel for your team, a budget-friendly promotional run or a retail collection for your shop, we will quote it honestly and tell you when it can ship." />
      
    </>);

}