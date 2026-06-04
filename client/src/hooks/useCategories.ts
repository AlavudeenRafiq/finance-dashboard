import { api } from '../api/client';
import { useAsync } from './useAsync';

export function useCategories() {
  return useAsync(() => api.categories.list(), []);
}
