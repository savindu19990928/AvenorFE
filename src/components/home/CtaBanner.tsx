import React from 'react';
import { ArrowRightIcon, MailIcon, MessageCircleIcon } from 'lucide-react';
import { ButtonLink } from '../ui/Button';
import { contactDetails } from '../../data/content';

interface CtaBannerProps {
  title?: string;
  body?: string;
}

export function CtaBanner({
  title = 'Tell us what you need made.',
  body = 'Send your quantity, fabric preference and artwork — you will receive an itemised quotation with lead times, not a range.'
}: CtaBannerProps) {
  return (
    <section className="bg-gold-400 text-navy-900">
      <div className="mx-auto flex max-w-container flex-col gap-10 px-6 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-900/75">{body}</p>
        </div>

        <div className="shrink-0">
          <ButtonLink to="/contact" variant="dark">
            Contact Us
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <div className="mt-6 space-y-2 text-sm font-medium">
            <a
              href={contactDetails.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition-colors duration-200 ease-brand hover:text-navy-700">
              
              <MessageCircleIcon className="h-4 w-4" aria-hidden="true" />
              WhatsApp {contactDetails.phone}
            </a>
            <a
              href={`mailto:${contactDetails.salesEmail}`}
              className="flex items-center gap-2 transition-colors duration-200 ease-brand hover:text-navy-700">
              
              <MailIcon className="h-4 w-4" aria-hidden="true" />
              {contactDetails.salesEmail}
            </a>
          </div>
        </div>
      </div>
    </section>);

}