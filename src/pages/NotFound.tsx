import React from 'react';
import { ButtonLink } from '../components/ui/Button';

export function NotFound() {
  return (
    <section className="bg-navy-900 text-cream">
      <div className="mx-auto flex max-w-container flex-col items-start px-6 py-28 lg:py-40">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-gold-400">
          Error 404
        </p>
        <h1 className="mt-5 max-w-xl font-display text-4xl font-medium leading-[1.06] tracking-tight sm:text-5xl">
          This page is not part of our collection.
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-navy-100/80">
          The page you were looking for has moved or no longer exists. Head back
          home, or send us your inquiry directly.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink to="/">Back to home</ButtonLink>
          <ButtonLink to="/contact" variant="outlineLight">
            Request a quote
          </ButtonLink>
        </div>
      </div>
    </section>);

}