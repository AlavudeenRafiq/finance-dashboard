import { api } from '../api/client';
import { useAsync } from './useAsync';

export function useTransactions(month: string) {
  return useAsync(() => api.transactions.list(month), [month]);
}
