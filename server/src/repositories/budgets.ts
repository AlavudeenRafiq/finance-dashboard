import db from '../db';
import { Budget } from '../types';

const SELECT_COLS = `
  b.id, b.category_id, b.month, b.amount,
  c.name  AS category_name,
  c.color AS category_color
`;

export function listBudgets(month: string): Budget[] {
  return db
    .prepare(`SELECT ${SELECT_COLS} FROM budgets b JOIN categories c ON b.category_id = c.id WHERE b.month = ? ORDER BY c.name`)
    .all(month) as Budget[];
}

export function upsertBudget(category_id: number, month: string, amount: number): Budget {
  db.prepare(
    `INSERT INTO budgets (category_id, month, amount) VALUES (?, ?, ?)
     ON CONFLICT(category_id, month) DO UPDATE SET amount = excluded.amount`,
  ).run(category_id, month, amount);

  return db
    .prepare(`SELECT ${SELECT_COLS} FROM budgets b JOIN categories c ON b.category_id = c.id WHERE b.category_id = ? AND b.month = ?`)
    .get(category_id, month) as Budget;
}

export function deleteBudget(id: number): boolean {
  const result = db.prepare('DELETE FROM budgets WHERE id = ?').run(id);
  return result.changes > 0;
}
