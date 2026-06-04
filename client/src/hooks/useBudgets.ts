import { api } from '../api/client';
import { useAsync } from './useAsync';

export function useBudgets(month: string) {
  return useAsync(() => api.budgets.list(month), [month]);
}
