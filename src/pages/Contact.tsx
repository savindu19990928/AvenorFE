import React from 'react';
import { PageHero } from '../components/layout/PageHero';
import { QuoteForm } from '../components/contact/QuoteForm';
import { ContactDetails } from '../components/contact/ContactDetails';
import { FaqSection } from '../components/contact/FaqSection';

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

      <FaqSection />
    </>);

}