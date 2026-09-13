import { useCallback, useEffect, useState } from 'react';
import type { Story } from '../types/api';
import { fetchStories } from '../utils/api';

type Status = 'loading' | 'ready' | 'error';

interface UseStoriesResult {
  stories: Story[];
  status: Status;
  error: string | null;
  reload: () => void;
}

export function useStories(): UseStoriesResult {
  const [stories, setStories] = useState<Story[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState<string | null>(null);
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
      setStories(result);
      setStatus('ready');
    }).
    catch((caught: Error) => {
      if (!active || caught.name === 'AbortError') return;
      setError(caught.message || 'The gallery could not be loaded.');
      setStatus('error');
    });

    return () => {
      active = false;
      controller.abort();
    };
  }, [attempt]);

  return { stories, status, error, reload };
}