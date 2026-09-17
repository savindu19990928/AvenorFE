import React from 'react';
import { MailIcon, PhoneIcon, UserIcon } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { useApiCollection } from '../../hooks/useApiCollection';
import { fetchDirectors } from '../../utils/api';
import type { Director } from '../../types/api';
import { publishableValue, telHref } from '../../utils/values';

function DirectorCard({ director }: {director: Director;}) {
  const phone = publishableValue(director.contact_number);
  const email = publishableValue(director.email);

  return (
    <li className="flex h-full flex-col overflow-hidden rounded-sm border border-navy-800/10 bg-white">
      <div className="aspect-[4/5] w-full bg-navy-800">
        {director.photo ?
        <img
          src={director.photo}
          alt={director.name}
          loading="lazy"
          className="h-full w-full object-cover" /> :


        <div className="flex h-full w-full items-center justify-center text-cream/30">
            <UserIcon className="h-10 w-10" aria-hidden="true" />
          </div>
        }
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-600">
          {director.role}
        </p>
        <h3 className="mt-2 font-display text-2xl font-medium text-navy-900">
          {director.name}
        </h3>
        {phone || email ?
        <div className="mt-auto space-y-2 pt-6">
            {phone ?
          <a
            href={telHref(phone)}
            className="flex items-center gap-2.5 text-sm text-navy-800 transition-colors duration-200 ease-brand hover:text-gold-600">
            
                <PhoneIcon className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                {phone}
              </a> :
          null}
            {email ?
          <a
            href={`mailto:${email}`}
            className="flex items-center gap-2.5 break-all text-sm text-navy-800 transition-colors duration-200 ease-brand hover:text-gold-600">
            
                <MailIcon className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                {email}
              </a> :
          null}
          </div> :
        null}
      </div>
    </li>);

}

export function DirectorsSection() {
  const { items: directors, status } = useApiCollection<Director>(fetchDirectors);

  // Nothing published yet, or the service is unavailable — leave the section out
  // rather than showing placeholder people.
  if (status === 'error' || status === 'ready' && directors.length === 0) {
    return null;
  }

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

        {status === 'loading' ?
        <div
          className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          role="status"
          aria-label="Loading directors">
          
            {Array.from({ length: 3 }).map((_, index) =>
          <div
            key={index}
            className="overflow-hidden rounded-sm border border-navy-800/10 bg-white"
            aria-hidden="true">
            
                <div className="aspect-[4/5] w-full animate-pulse bg-navy-100" />
                <div className="space-y-3 p-6">
                  <div className="h-3 w-24 animate-pulse rounded-sm bg-navy-100" />
                  <div className="h-6 w-40 animate-pulse rounded-sm bg-navy-100" />
                </div>
              </div>
          )}
          </div> :

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {directors.map((director, index) =>
          <Reveal key={director.id} delay={index * 0.05} className="h-full">
                <DirectorCard director={director} />
              </Reveal>
          )}
          </ul>
        }
      </div>
    </section>);

}