import { useCallback, useEffect, useState } from 'react';
import type { Story } from '../types/api';
import { fetchStories } from '../utils/api';
import { fallbackStories } from '../data/fallbackStories';

type Status = 'loading' | 'ready' | 'error';

interface UseStoriesResult {
  stories: Story[];
  status: Status;
  error: string | null;
  /** True when the gallery service was unreachable and sample content is shown. */
  usingFallback: boolean;
  reload: () => void;
}

export function useStories(): UseStoriesResult {
  const [stories, setStories] = useState<Story[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const reload = useCallback(() => {
    setAttempt((value) => value + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setStatus('loading');
    setError(null);

    fetchStories(controller.signal).
    then((result) => {
      if (!active) return;
      // A successful but empty response is a genuine empty state — never
      // substitute sample content for it.
      setStories(result);
      setUsingFallback(false);
      setStatus('ready');
    }).
    catch((caught: Error) => {
      if (!active || caught.name === 'AbortError') return;
      // The service could not be reached, so fall back to sample content.
      setStories(fallbackStories);
      setUsingFallback(true);
      setError(caught.message || 'The gallery service could not be reached.');
      setStatus('ready');
    });

    return () => {
      active = false;
      controller.abort();
    };
  }, [attempt]);

  return { stories, status, error, usingFallback, reload };
}