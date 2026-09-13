import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { CtaBanner } from '../components/home/CtaBanner';
import { IMAGES, capabilities, mission, values, vision } from '../data/content';
import { getIcon } from '../utils/iconMap';

const materials = [
{
  title: 'The machines',
  body: 'High-precision Japanese sewing machines run our cutting and stitching lines. Consistent needle tension is what keeps seams straight and hems flat after dozens of washes — it is the difference customers feel first.'
},
{
  title: 'The yarn',
  body: 'We buy the finest quality cotton yarn rather than the cheapest available lot. It costs more per kilo, and it is why our garments stay soft, breathable and dimensionally stable instead of going stiff and shrinking.'
},
{
  title: 'The inks',
  body: 'Premium Italian printing inks hold their density and colour after repeated washing. Fine line work and light-on-dark prints stay sharp, which matters when the print carries a brand mark.'
}];


export function About() {
  return (
    <>
      <PageHero
        eyebrow="About Avenor Apparel"
        title="A manufacturer built around one decision: quality first."
        intro="Avenor Apparel (Pvt) Ltd is a garment manufacturer producing custom promotional and wholesale apparel. We operate two brands — Zevora Apparel and Gemora Apparel — on a single production floor and a single quality standard." />
      

      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto grid max-w-container items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]">
              Who we are
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-navy-700/80">
              <p>
                We exist because too many bulk apparel orders arrive late, off-shade
                or stitched badly — and the buyer only finds out when the boxes are
                opened. Our answer was to control the things that actually decide
                garment quality: the machinery, the yarn, the inks and the
                inspection.
              </p>
              <p>
                Today we manufacture for corporate teams, event organisers, sports
                clubs and schools through Zevora Apparel, and supply retail shops,
                boutiques and distributors through Gemora Apparel. Both brands draw
                on the same production lines, the same materials and the same
                inspection process.
              </p>
              <p>
                Most of our work is repeat work. That only happens when the second
                order matches the first, and arrives when we said it would.
              </p>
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
              src={IMAGES.machinery}
              alt="Operator guiding fabric through a high-precision industrial sewing machine"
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

      <section className="bg-cream py-20 lg:py-28">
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
        body="Whether it is 50 event t-shirts or a standing wholesale contract, we will quote it honestly and tell you exactly when it can ship." />
      
    </>);

}