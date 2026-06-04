import db from '../db';
import { Transaction } from '../types';

const SELECT_COLS = `
  t.id, t.date, t.description, t.amount, t.type, t.category_id, t.created_at,
  c.name  AS category_name,
  c.color AS category_color
`;

export function listTransactions(month?: string, limit?: number): Transaction[] {
  let sql = `SELECT ${SELECT_COLS} FROM transactions t LEFT JOIN categories c ON t.category_id = c.id`;
  const params: (string | number)[] = [];
  if (month) {
    sql += ` WHERE t.date LIKE ?`;
    params.push(`${month}%`);
  }
  sql += ' ORDER BY t.date DESC, t.id DESC';
  if (limit) {
    sql += ' LIMIT ?';
    params.push(limit);
  }
  return db.prepare(sql).all(...params) as Transaction[];
}

export function getTransactionById(id: number): Transaction | undefined {
  return db
    .prepare(`SELECT ${SELECT_COLS} FROM transactions t LEFT JOIN categories c ON t.category_id = c.id WHERE t.id = ?`)
    .get(id) as Transaction | undefined;
}

export function createTransaction(
  date: string,
  description: string,
  amount: number,
  type: 'expense' | 'income',
  category_id: number | null,
): Transaction {
  const stmt = db.prepare(
    'INSERT INTO transactions (date, description, amount, type, category_id) VALUES (?, ?, ?, ?, ?)',
  );
  const result = stmt.run(date, description, amount, type, category_id);
  return getTransactionById(result.lastInsertRowid as number)!;
}

export function updateTransaction(
  id: number,
  date: string,
  description: string,
  amount: number,
  type: 'expense' | 'income',
  category_id: number | null,
): boolean {
  const result = db
    .prepare('UPDATE transactions SET date=?, description=?, amount=?, type=?, category_id=? WHERE id=?')
    .run(date, description, amount, type, category_id, id);
  return result.changes > 0;
}

export function deleteTransaction(id: number): boolean {
  const result = db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
  return result.changes > 0;
}
