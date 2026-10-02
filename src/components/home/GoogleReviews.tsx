import React from 'react';
import { StarIcon } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { useApiCollection } from '../../hooks/useApiCollection';
import { fetchReviews } from '../../utils/api';
import type { Review } from '../../types/api';
import { publishableValue } from '../../utils/values';

function Stars({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <span
      className="flex items-center gap-0.5"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <StarIcon
          key={index}
          className={[
            'h-4 w-4',
            index < rounded ? 'fill-gold-500 text-gold-500' : 'text-navy-200'
          ].join(' ')}
          aria-hidden="true"
        />
      ))}
      <span className="sr-only">{rating} out of 5 stars</span>
    </span>
  );
}

export function GoogleReviews() {
  const { items, status } = useApiCollection<Review>(fetchReviews);

  const reviews = items.filter((review) => publishableValue(review.Description));

  // No reviews published, or the service is unavailable — skip the section.
  if (status === 'error' || status === 'ready' && reviews.length === 0) {
    return null;
  }

  const average =
  reviews.length > 0 ?
  reviews.reduce((total, review) => total + (review.rate ?? 0), 0) / reviews.length :
  0;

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
          {status === 'ready' ?
          <div className="flex shrink-0 items-center gap-4 border-l-2 border-gold-400 pl-5">
              <p className="font-display text-5xl leading-none text-navy-900">
                {average.toFixed(1)}
              </p>
              <div>
                <Stars rating={average} />
                <p className="mt-1.5 text-xs uppercase tracking-[0.16em] text-navy-700/60">
                  {reviews.length} Google {reviews.length === 1 ? 'review' : 'reviews'}
                </p>
              </div>
            </div> :
          null}
        </div>

        {status === 'loading' ?
        <div
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          role="status"
          aria-label="Loading reviews">
          
            {Array.from({ length: 4 }).map((_, index) =>
          <div
            key={index}
            className="space-y-4 border border-navy-800/10 p-6"
            aria-hidden="true">
            
                <div className="h-4 w-24 animate-pulse rounded-sm bg-navy-100" />
                <div className="h-3 w-full animate-pulse rounded-sm bg-navy-100" />
                <div className="h-3 w-5/6 animate-pulse rounded-sm bg-navy-100" />
                <div className="h-3 w-2/3 animate-pulse rounded-sm bg-navy-100" />
              </div>
          )}
          </div> :

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {reviews.map((review, index) => {
            const brand = publishableValue(review.brand);
            return (
              <Reveal key={review.id} delay={index * 0.05} className="h-full">
                  <li className="flex h-full flex-col border border-navy-800/10 p-6">
                    <Stars rating={review.rate ?? 0} />
                    <p className="mt-4 text-[0.9375rem] leading-relaxed text-navy-700/85">
                      “{publishableValue(review.Description)}”
                    </p>
                    <div className="mt-auto pt-6">
                      <p className="text-sm font-semibold text-navy-900">
                        {review.name}
                      </p>
                      {brand ?
                    <p className="mt-0.5 text-xs text-navy-700/60">{brand}</p> :
                    null}
                    </div>
                  </li>
                </Reveal>);

          })}
          </ul>
        }
      </div>
    </section>);

}