import db from '../db';
import { SpendingByCategory, BudgetVsActual, MonthlySummary } from '../types';

export function spendingByCategory(month: string): SpendingByCategory[] {
  return db
    .prepare(
      `SELECT
         COALESCE(c.name, 'Uncategorized') AS category,
         COALESCE(c.color, '#94a3b8')       AS color,
         SUM(t.amount)                       AS total
       FROM transactions t
       LEFT JOIN categories c ON t.category_id = c.id
       WHERE t.type = 'expense' AND t.date LIKE ?
       GROUP BY t.category_id
       ORDER BY total DESC`,
    )
    .all(`${month}%`) as SpendingByCategory[];
}

export function budgetVsActual(month: string): BudgetVsActual[] {
  // Include categories that have either a budget OR expenses this month
  return db
    .prepare(
      `SELECT
         c.name   AS category,
         c.color  AS color,
         COALESCE(b.amount, 0)   AS budget,
         COALESCE(SUM(CASE WHEN t.type='expense' THEN t.amount ELSE 0 END), 0) AS actual
       FROM categories c
       LEFT JOIN budgets b ON b.category_id = c.id AND b.month = ?
       LEFT JOIN transactions t ON t.category_id = c.id AND t.date LIKE ? AND t.type='expense'
       WHERE b.id IS NOT NULL OR t.id IS NOT NULL
       GROUP BY c.id
       ORDER BY c.name`,
    )
    .all(month, `${month}%`) as BudgetVsActual[];
}

export function monthlySummary(month: string): MonthlySummary {
  const row = db
    .prepare(
      `SELECT
         SUM(CASE WHEN type='income'  THEN amount ELSE 0 END) AS income,
         SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) AS expenses
       FROM transactions
       WHERE date LIKE ?`,
    )
    .get(`${month}%`) as { income: number | null; expenses: number | null };

  const income = row.income ?? 0;
  const expenses = row.expenses ?? 0;
  return { income, expenses, net: income - expenses };
}
