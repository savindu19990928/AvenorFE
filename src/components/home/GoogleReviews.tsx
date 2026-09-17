import React from 'react';
import { StarIcon } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { googleReviews, reviewSummary } from '../../data/reviews';

function Stars({ rating }: {rating: number;}) {
  return (
    <span className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) =>
      <StarIcon
        key={index}
        className={[
        'h-4 w-4',
        index < Math.round(rating) ?
        'fill-gold-500 text-gold-500' :
        'text-navy-200'].
        join(' ')}
        aria-hidden="true" />

      )}
    </span>);

}

export function GoogleReviews() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-container px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]">
              What our customers say
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-700/75">
              Reviews from businesses, organisations and retailers we produce for.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-4 border-l-2 border-gold-400 pl-5">
            <p className="font-display text-5xl leading-none text-navy-900">
              {reviewSummary.rating.toFixed(1)}
            </p>
            <div>
              <Stars rating={reviewSummary.rating} />
              <p className="mt-1.5 text-xs uppercase tracking-[0.16em] text-navy-700/60">
                Google Reviews
              </p>
            </div>
          </div>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {googleReviews.map((review, index) =>
          <Reveal key={review.id} delay={index * 0.05} className="h-full">
              <li className="flex h-full flex-col border border-navy-800/10 p-6">
                <Stars rating={review.rating} />
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-navy-700/85">
                  “{review.text}”
                </p>
                <div className="mt-auto pt-6">
                  <p className="text-sm font-semibold text-navy-900">
                    {review.author}
                  </p>
                  <p className="mt-0.5 text-xs text-navy-700/60">
                    {review.role} · {review.timeAgo}
                  </p>
                </div>
              </li>
            </Reveal>
          )}
        </ul>
      </div>
    </section>);

}