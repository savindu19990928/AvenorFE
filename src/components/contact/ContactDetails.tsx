import React from 'react';
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { contactDetails } from '../../data/content';

export function ContactDetails() {
  return (
    <div className="bg-navy-900 p-8 text-cream sm:p-10">
      <h2 className="font-display text-2xl font-medium">Speak to our team</h2>
      <p className="mt-3 text-sm leading-relaxed text-navy-100/75">
        Prefer to talk it through first? Call or email us directly — artwork files
        are welcome by email.
      </p>

      <ul className="mt-8 space-y-6 text-sm">
        <li className="flex gap-4">
          <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-cream/50">
              Phone
            </p>
            <a
              href={contactDetails.phoneHref}
              className="mt-1 block text-cream transition-colors duration-200 ease-brand hover:text-gold-300">
              
              {contactDetails.phone}
            </a>
          </div>
        </li>
        <li className="flex gap-4">
          <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-cream/50">
              Email
            </p>
            <a
              href={`mailto:${contactDetails.salesEmail}`}
              className="mt-1 block text-cream transition-colors duration-200 ease-brand hover:text-gold-300">
              
              {contactDetails.salesEmail}
            </a>
            <a
              href={`mailto:${contactDetails.email}`}
              className="mt-1 block text-cream/70 transition-colors duration-200 ease-brand hover:text-gold-300">
              
              {contactDetails.email}
            </a>
          </div>
        </li>
        <li className="flex gap-4">
          <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-cream/50">
              Factory &amp; office
            </p>
            <p className="mt-1 text-cream/85">{contactDetails.address}</p>
          </div>
        </li>
        <li className="flex gap-4">
          <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-cream/50">
              Opening hours
            </p>
            <dl className="mt-2 space-y-1">
              {contactDetails.hours.map((entry) =>
              <div key={entry.days} className="flex flex-wrap gap-x-2">
                  <dt className="text-cream/70">{entry.days}</dt>
                  <dd className="text-cream">{entry.time}</dd>
                </div>
              )}
            </dl>
          </div>
        </li>
      </ul>
    </div>);

}