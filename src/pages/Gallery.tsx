import React, { useState } from 'react';
import { AlertCircleIcon, ImageIcon, RefreshCwIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { StoryAlbum } from '../components/gallery/StoryAlbum';
import { Lightbox } from '../components/gallery/Lightbox';
import { Button } from '../components/ui/Button';
import { CtaBanner } from '../components/home/CtaBanner';
import { useStories } from '../hooks/useStories';

export function Gallery() {
  const { stories, status, error, reload } = useStories();
  const [active, setActive] = useState<{storyIndex: number;photoIndex: number;} | null>(null);

  const activeStory = active ? stories[active.storyIndex] : null;

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Work we have delivered."
        intro="Production runs, printed samples and finished orders from our factory floor. Every piece here was made on the same lines that will make yours." />
      

      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-container px-6">
          {status === 'loading' ?
          <div className="space-y-16" role="status" aria-label="Loading gallery">
              {Array.from({ length: 2 }).map((_, storyIndex) =>
            <div key={storyIndex}>
                  <div className="h-9 w-2/3 max-w-sm animate-pulse rounded-sm bg-navy-100" />
                  <div className="mt-3 h-4 w-full max-w-xl animate-pulse rounded-sm bg-navy-100/70" />
                  <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
                    {Array.from({ length: 5 }).map((__, photoIndex) =>
                <div
                  key={photoIndex}
                  className={[
                  'animate-pulse rounded-sm bg-navy-100',
                  photoIndex === 0 ?
                  'aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto' :
                  'aspect-square'].
                  join(' ')} />

                )}
                  </div>
                </div>
            )}
            </div> :
          null}

          {status === 'error' ?
          <div
            role="alert"
            className="mx-auto max-w-xl rounded-sm border border-navy-800/10 bg-white p-10 text-center shadow-lift">
            
              <AlertCircleIcon className="mx-auto h-9 w-9 text-gold-600" aria-hidden="true" />
              <h2 className="mt-5 font-display text-2xl font-medium text-navy-900">
                The gallery could not be loaded
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-navy-700/75">
                {error}
              </p>
              <Button variant="outlineDark" className="mt-7" onClick={reload}>
                <RefreshCwIcon className="h-4 w-4" aria-hidden="true" />
                Try again
              </Button>
            </div> :
          null}

          {status === 'ready' && stories.length === 0 ?
          <div className="mx-auto max-w-xl rounded-sm border border-navy-800/10 bg-white p-10 text-center shadow-lift">
              <ImageIcon className="mx-auto h-9 w-9 text-navy-300" aria-hidden="true" />
              <h2 className="mt-5 font-display text-2xl font-medium text-navy-900">
                Our gallery is being updated
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-navy-700/75">
                New photographs from the factory floor are on the way. In the
                meantime, contact us and we will send samples of recent work
                directly.
              </p>
            </div> :
          null}

          {status === 'ready' && stories.length > 0 ?
          <div className="space-y-20 lg:space-y-24">
              {stories.map((story, storyIndex) =>
            <StoryAlbum
              key={story.id}
              story={story}
              onOpenPhoto={(photoIndex) => setActive({ storyIndex, photoIndex })} />

            )}
            </div> :
          null}
        </div>
      </section>

      <Lightbox
        photos={activeStory?.photos ?? []}
        index={active ? active.photoIndex : null}
        title={activeStory?.title ?? ''}
        onClose={() => setActive(null)}
        onNavigate={(photoIndex) =>
        setActive((current) => current ? { ...current, photoIndex } : current)
        } />
      

      <CtaBanner
        title="Want something like this made?"
        body="Send us a reference or your own artwork and we will quote it with fabric options and a delivery date." />
      
    </>);

}