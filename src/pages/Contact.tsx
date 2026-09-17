import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { QuoteForm } from '../components/contact/QuoteForm';
import { ContactDetails } from '../components/contact/ContactDetails';
import { FaqList } from '../components/contact/FaqList';

export function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your order."
        intro="Tell us whether you need custom promotional apparel, a budget-friendly promotional run or retail collections for your shop — we will reply with pricing and lead times within one working day." />
      

      <section className="bg-cream py-20 lg:py-24">
        <div className="mx-auto grid max-w-container gap-8 px-6 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
          <QuoteForm />
          <ContactDetails />
        </div>
      </section>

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
          <FaqList />
        </div>
      </section>
    </>);

}