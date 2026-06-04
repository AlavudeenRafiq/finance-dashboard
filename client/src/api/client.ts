import type {
  Category, Transaction, Budget,
  SpendingByCategory, BudgetVsActual, MonthlySummary,
} from '../types';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (res.status === 204) return undefined as T;
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? `HTTP ${res.status}`);
  return data as T;
}

// ── Categories ────────────────────────────────────────────────────────────────
export const api = {
  categories: {
    list: () => request<Category[]>('/categories'),
    create: (name: string, color: string) =>
      request<Category>('/categories', { method: 'POST', body: JSON.stringify({ name, color }) }),
    update: (id: number, name: string, color: string) =>
      request<Category>(`/categories/${id}`, { method: 'PUT', body: JSON.stringify({ name, color }) }),
    delete: (id: number) => request<void>(`/categories/${id}`, { method: 'DELETE' }),
  },

  transactions: {
    list: (month?: string, limit?: number) => {
      const params = new URLSearchParams();
      if (month) params.set('month', month);
      if (limit) params.set('limit', String(limit));
      const qs = params.toString() ? `?${params}` : '';
      return request<Transaction[]>(`/transactions${qs}`);
    },
    create: (tx: Omit<Transaction, 'id' | 'created_at' | 'category_name' | 'category_color'>) =>
      request<Transaction>('/transactions', { method: 'POST', body: JSON.stringify(tx) }),
    update: (id: number, tx: Omit<Transaction, 'id' | 'created_at' | 'category_name' | 'category_color'>) =>
      request<Transaction>(`/transactions/${id}`, { method: 'PUT', body: JSON.stringify(tx) }),
    delete: (id: number) => request<void>(`/transactions/${id}`, { method: 'DELETE' }),
  },

  budgets: {
    list: (month: string) => request<Budget[]>(`/budgets?month=${month}`),
    upsert: (category_id: number, month: string, amount: number) =>
      request<Budget>('/budgets', { method: 'POST', body: JSON.stringify({ category_id, month, amount }) }),
    delete: (id: number) => request<void>(`/budgets/${id}`, { method: 'DELETE' }),
  },

  analytics: {
    spendingByCategory: (month: string) =>
      request<SpendingByCategory[]>(`/analytics/spending-by-category?month=${month}`),
    budgetVsActual: (month: string) =>
      request<BudgetVsActual[]>(`/analytics/budget-vs-actual?month=${month}`),
    summary: (month: string) => request<MonthlySummary>(`/analytics/summary?month=${month}`),
  },
};
