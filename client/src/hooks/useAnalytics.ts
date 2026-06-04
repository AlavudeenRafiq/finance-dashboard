import { api } from '../api/client';
import { useAsync } from './useAsync';

export function useSpending(month: string) {
  return useAsync(() => api.analytics.spendingByCategory(month), [month]);
}

export function useBudgetVsActual(month: string) {
  return useAsync(() => api.analytics.budgetVsActual(month), [month]);
}

export function useSummary(month: string) {
  return useAsync(() => api.analytics.summary(month), [month]);
}
