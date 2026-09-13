import React, { useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from 'lucide-react';
import type { StoryPhoto } from '../../types/api';

interface LightboxProps {
  photos: StoryPhoto[];
  index: number | null;
  title: string;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({ photos, index, title, onClose, onNavigate }: LightboxProps) {
  const isOpen = index !== null && index >= 0 && index < photos.length;

  const step = useCallback(
    (direction: number) => {
      if (index === null || photos.length === 0) return;
      const next = (index + direction + photos.length) % photos.length;
      onNavigate(next);
    },
    [index, onNavigate, photos.length]
  );

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };

    window.addEventListener('keydown', handleKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose, step]);

  const photo = isOpen ? photos[index as number] : null;

  return (
    <AnimatePresence>
      {isOpen && photo ?
      <motion.div
        key="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={`${title} — image ${(index as number) + 1} of ${photos.length}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
        className="fixed inset-0 z-[100] flex flex-col bg-navy-950/95 p-4 sm:p-8"
        onClick={onClose}>
        
          <div className="flex items-center justify-between gap-4 text-cream">
            <p className="truncate text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-gold-400">
              {title} · {(index as number) + 1}/{photos.length}
            </p>
            <button
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            autoFocus
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-cream/20 transition-colors duration-200 ease-brand hover:border-gold-400 hover:text-gold-300">
            
              <XIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
          className="flex min-h-0 flex-1 items-center justify-center gap-3 py-4 sm:gap-6"
          onClick={(event) => event.stopPropagation()}>
          
            {photos.length > 1 ?
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous image"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-cream/20 text-cream transition-colors duration-200 ease-brand hover:border-gold-400 hover:text-gold-300">
            
                <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
              </button> :
          null}

            <motion.img
            key={photo.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            src={photo.photo}
            alt={photo.description || `${title} photograph`}
            className="max-h-full min-h-0 w-auto max-w-full rounded-sm object-contain" />
          

            {photos.length > 1 ?
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next image"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-cream/20 text-cream transition-colors duration-200 ease-brand hover:border-gold-400 hover:text-gold-300">
            
                <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
              </button> :
          null}
          </div>

          {photo.description ?
        <p
          className="mx-auto max-w-2xl text-center text-sm text-cream/70"
          onClick={(event) => event.stopPropagation()}>
          
              {photo.description}
            </p> :
        null}
        </motion.div> :
      null}
    </AnimatePresence>);

}