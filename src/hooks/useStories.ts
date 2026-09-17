import type { Story } from '../types/api';
import { fetchStories } from '../utils/api';
import { useApiCollection } from './useApiCollection';
import type { CollectionStatus } from './useApiCollection';

interface UseStoriesResult {
  stories: Story[];
  status: CollectionStatus;
  error: string | null;
  /** True once the gallery loaded successfully with no albums to show. */
  isEmpty: boolean;
  reload: () => void;
}

export function useStories(): UseStoriesResult {
  const { items, status, error, isEmpty, reload } = useApiCollection<Story>(fetchStories);
  return { stories: items, status, error, isEmpty, reload };
}