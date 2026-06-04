import db from '../db';
import { Category } from '../types';

export function listCategories(): Category[] {
  return db.prepare('SELECT * FROM categories ORDER BY name').all() as Category[];
}

export function getCategoryById(id: number): Category | undefined {
  return db.prepare('SELECT * FROM categories WHERE id = ?').get(id) as Category | undefined;
}

export function createCategory(name: string, color: string): Category {
  const stmt = db.prepare('INSERT INTO categories (name, color) VALUES (?, ?)');
  const result = stmt.run(name, color);
  return { id: result.lastInsertRowid as number, name, color };
}

export function updateCategory(id: number, name: string, color: string): boolean {
  const result = db.prepare('UPDATE categories SET name = ?, color = ? WHERE id = ?').run(name, color, id);
  return result.changes > 0;
}

export function deleteCategory(id: number): boolean {
  const result = db.prepare('DELETE FROM categories WHERE id = ?').run(id);
  return result.changes > 0;
}
