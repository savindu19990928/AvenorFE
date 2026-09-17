import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { useStories } from '../../hooks/useStories';

export function GalleryPreview() {
  const { stories, status } = useStories();

  const photos = stories.
  flatMap((story) =>
  (story.photos ?? []).map((photo) => ({ photo, storyTitle: story.title }))
  ).
  slice(0, 8);

  // Recent work only appears when the gallery actually has photographs.
  if (status === 'error' || status === 'ready' && photos.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-container px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem]">
              Recent work
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-700/75">
              Orders we have produced for businesses, organisations, events and
              retail partners.
            </p>
          </div>
          <Link
            to="/gallery"
            className="inline-flex shrink-0 items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-navy-800 transition-colors duration-200 ease-brand hover:text-gold-600">
            
            Full gallery
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {status === 'loading' ?
          Array.from({ length: 8 }).map((_, index) =>
          <div
            key={index}
            className="aspect-square animate-pulse rounded-sm bg-navy-50"
            aria-hidden="true" />

          ) :
          photos.map(({ photo, storyTitle }) =>
          <Link
            key={photo.id}
            to="/gallery"
            className="group relative block aspect-square overflow-hidden rounded-sm bg-navy-100">
            
                  <img
              src={photo.photo}
              alt={photo.description || storyTitle}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 ease-brand group-hover:scale-[1.03]" />
            
                </Link>
          )}
        </div>
        {status === 'loading' ?
        <p className="sr-only" role="status">
            Loading recent work
          </p> :
        null}
      </div>
    </section>);

}