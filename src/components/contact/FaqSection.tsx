import React from 'react';
import { FaqList } from './FaqList';
import { useApiCollection } from '../../hooks/useApiCollection';
import { fetchFaqs } from '../../utils/api';
import type { Faq } from '../../types/api';
import { contactDetails } from '../../data/content';

export function FaqSection() {
  const { items: faqs, status } = useApiCollection<Faq>(fetchFaqs);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-container gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-navy-900 sm:text-4xl">
            Common questions
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-navy-700/75">
            The details buyers ask about most often before placing a first
            order.
          </p>
        </div>

        {status === 'loading' ?
        <div
          className="divide-y divide-navy-800/10 border-y border-navy-800/10"
          role="status"
          aria-label="Loading questions">
          
            {Array.from({ length: 4 }).map((_, index) =>
          <div key={index} className="py-6" aria-hidden="true">
                <div className="h-5 w-3/4 animate-pulse rounded-sm bg-navy-100" />
              </div>
          )}
          </div> :
        null}

        {status === 'ready' && faqs.length > 0 ? <FaqList faqs={faqs} /> : null}

        {status === 'error' || status === 'ready' && faqs.length === 0 ?
        <div className="border-y border-navy-800/10 py-8">
            <p className="text-[0.9375rem] leading-relaxed text-navy-700/75">
              We have not published any questions yet. Send us your question
              using the form above, or message us on WhatsApp at{' '}
              <a
              href={contactDetails.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-navy-900 underline decoration-gold-500 underline-offset-4">
              
                {contactDetails.phone}
              </a>
              .
            </p>
          </div> :
        null}
      </div>
    </section>);

}