export interface Category {
  id: number;
  name: string;
  color: string;
}

export interface Transaction {
  id: number;
  date: string;         // YYYY-MM-DD
  description: string;
  amount: number;
  type: 'expense' | 'income';
  category_id: number | null;
  created_at: string;
  // joined
  category_name?: string;
  category_color?: string;
}

export interface Budget {
  id: number;
  category_id: number;
  month: string;        // YYYY-MM
  amount: number;
  // joined
  category_name?: string;
  category_color?: string;
}

export interface SpendingByCategory {
  category: string;
  color: string;
  total: number;
}

export interface BudgetVsActual {
  category: string;
  color: string;
  budget: number;
  actual: number;
}

export interface MonthlySummary {
  income: number;
  expenses: number;
  net: number;
}
