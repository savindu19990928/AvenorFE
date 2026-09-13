import React, { useState } from 'react';
import { ImageOffIcon } from 'lucide-react';
import type { Story } from '../../types/api';

interface StoryAlbumProps {
  story: Story;
  onOpenPhoto: (index: number) => void;
}

function PhotoTile({
  src,
  alt,
  onClick,
  featured





}: {src: string;alt: string;onClick: () => void;featured: boolean;}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      className={[
      'group relative block overflow-hidden rounded-sm bg-navy-100',
      featured ?
      'aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto' :
      'aspect-square'].
      join(' ')}
      aria-label={`Open image: ${alt}`}>
      
      {failed ?
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-navy-400">
          <ImageOffIcon className="h-6 w-6" aria-hidden="true" />
          <span className="text-xs">Image unavailable</span>
        </span> :

      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={[
        'h-full w-full object-cover transition-[opacity,transform] duration-300 ease-brand group-hover:scale-[1.03]',
        loaded ? 'opacity-100' : 'opacity-0'].
        join(' ')} />

      }
      <span
        className="pointer-events-none absolute inset-0 bg-navy-950/0 transition-colors duration-200 ease-brand group-hover:bg-navy-950/15"
        aria-hidden="true" />
      
    </button>);

}

export function StoryAlbum({ story, onOpenPhoto }: StoryAlbumProps) {
  const photos = story.photos ?? [];

  return (
    <article>
      <header className="flex flex-col gap-3 border-b border-navy-800/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-navy-900 sm:text-4xl">
            {story.title}
          </h2>
          {story.description ?
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-navy-700/75">
              {story.description}
            </p> :
          null}
        </div>
        <p className="shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-navy-700/50">
          {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
        </p>
      </header>

      {photos.length === 0 ?
      <p className="mt-8 text-sm text-navy-700/60">
          Photographs for this story are being added.
        </p> :

      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {photos.map((photo, index) =>
        <PhotoTile
          key={photo.id}
          src={photo.photo}
          alt={photo.description || `${story.title} photograph ${index + 1}`}
          featured={index === 0 && photos.length > 2}
          onClick={() => onOpenPhoto(index)} />

        )}
        </div>
      }
    </article>);

}