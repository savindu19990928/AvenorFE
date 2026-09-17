import React from 'react';
import { UserIcon } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { directors } from '../../data/directors';

export function DirectorsSection() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-container px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]">
            Our directors
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-700/75">
            The people responsible for how Avenor Apparel is run — from the
            production floor to the partnerships we build with businesses and
            retailers.
          </p>
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {directors.map((director, index) =>
          <Reveal key={director.id} delay={index * 0.05} className="h-full">
              <li className="flex h-full flex-col overflow-hidden rounded-sm border border-navy-800/10 bg-white">
                <div className="aspect-[4/5] w-full bg-navy-800">
                  {director.photo ?
                <img
                  src={director.photo}
                  alt={director.name || director.role}
                  className="h-full w-full object-cover" /> :


                <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-cream/40">
                      <UserIcon className="h-10 w-10" aria-hidden="true" />
                      <span className="text-[0.625rem] uppercase tracking-[0.2em]">
                        Photo to be added
                      </span>
                    </div>
                }
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-600">
                    {director.role}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-navy-900">
                    {director.name || 'Name to be confirmed'}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-navy-700/75">
                    {director.bio}
                  </p>
                </div>
              </li>
            </Reveal>
          )}
        </ul>
      </div>
    </section>);

}