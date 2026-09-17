import { useCallback, useEffect, useState } from 'react';

export type CollectionStatus = 'loading' | 'ready' | 'error';

export interface UseApiCollectionResult<T> {
  items: T[];
  status: CollectionStatus;
  error: string | null;
  /** True once the request succeeded but the admin panel holds no records. */
  isEmpty: boolean;
  reload: () => void;
}

/**
 * Fetches a list from the admin API. Live data only — nothing is substituted
 * when a collection is empty or unreachable, so every surface can show a
 * genuine empty state instead of sample content.
 */
export function useApiCollection<T>(
fetcher: (signal?: AbortSignal) => Promise<T[]>)
: UseApiCollectionResult<T> {
  const [items, setItems] = useState<T[]>([]);
  const [status, setStatus] = useState<CollectionStatus>('loading');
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

    fetcher(controller.signal).
    then((result) => {
      if (!active) return;
      setItems(result);
      setStatus('ready');
    }).
    catch((caught: Error) => {
      if (!active || caught.name === 'AbortError') return;
      setItems([]);
      setError(caught.message || 'This content could not be loaded.');
      setStatus('error');
    });

    return () => {
      active = false;
      controller.abort();
    };
  }, [fetcher, attempt]);

  return {
    items,
    status,
    error,
    isEmpty: status === 'ready' && items.length === 0,
    reload
  };
}