/**
 * Seed script — synthetic data only, no PHI/PII.
 * Run: npm run seed (from server/)
 */
import db from './db';

// Wipe existing seed data
db.exec('DELETE FROM budgets; DELETE FROM transactions; DELETE FROM categories;');

// ── Categories ──────────────────────────────────────────────────────────────
const CATEGORIES = [
  { name: 'Housing',       color: '#6366f1' },
  { name: 'Groceries',     color: '#10b981' },
  { name: 'Transport',     color: '#f59e0b' },
  { name: 'Dining Out',    color: '#ef4444' },
  { name: 'Entertainment', color: '#8b5cf6' },
  { name: 'Utilities',     color: '#06b6d4' },
  { name: 'Healthcare',    color: '#ec4899' },
  { name: 'Shopping',      color: '#f97316' },
];

const insertCat = db.prepare('INSERT INTO categories (name, color) VALUES (?, ?)');
const catIds: Record<string, number> = {};
for (const c of CATEGORIES) {
  const r = insertCat.run(c.name, c.color);
  catIds[c.name] = r.lastInsertRowid as number;
  console.log(`  Category: ${c.name} (id=${catIds[c.name]})`);
}

// ── Helpers ──────────────────────────────────────────────────────────────────
function pad(n: number) { return String(n).padStart(2, '0'); }

// Seeded pseudo-random to keep data deterministic
let seed = 42;
function rand(min: number, max: number): number {
  seed = (seed * 1664525 + 1013904223) & 0xffffffff;
  const t = (seed >>> 0) / 0xffffffff;
  return +(min + t * (max - min)).toFixed(2);
}

function randomDay(year: number, month: number): string {
  const days = new Date(year, month, 0).getDate();
  const d = Math.floor(rand(1, days));
  return `${year}-${pad(month)}-${pad(d)}`;
}

// ── Transactions ─────────────────────────────────────────────────────────────
interface TxTemplate {
  description: string;
  category: string;
  minAmt: number;
  maxAmt: number;
  type: 'expense' | 'income';
  frequency: number; // times per month
}

const TEMPLATES: TxTemplate[] = [
  { description: 'Rent payment',       category: 'Housing',       minAmt: 1200, maxAmt: 1200, type: 'expense', frequency: 1 },
  { description: 'Salary deposit',     category: 'Housing',       minAmt: 4500, maxAmt: 5200, type: 'income',  frequency: 2 },
  { description: 'Grocery run',        category: 'Groceries',     minAmt: 60,   maxAmt: 130,  type: 'expense', frequency: 6 },
  { description: 'Farmers market',     category: 'Groceries',     minAmt: 25,   maxAmt: 60,   type: 'expense', frequency: 2 },
  { description: 'Bus pass',           category: 'Transport',     minAmt: 90,   maxAmt: 90,   type: 'expense', frequency: 1 },
  { description: 'Gas station',        category: 'Transport',     minAmt: 40,   maxAmt: 80,   type: 'expense', frequency: 3 },
  { description: 'Restaurant lunch',   category: 'Dining Out',    minAmt: 15,   maxAmt: 35,   type: 'expense', frequency: 5 },
  { description: 'Coffee shop',        category: 'Dining Out',    minAmt: 5,    maxAmt: 12,   type: 'expense', frequency: 8 },
  { description: 'Streaming service',  category: 'Entertainment', minAmt: 15,   maxAmt: 18,   type: 'expense', frequency: 1 },
  { description: 'Cinema tickets',     category: 'Entertainment', minAmt: 20,   maxAmt: 45,   type: 'expense', frequency: 2 },
  { description: 'Electric bill',      category: 'Utilities',     minAmt: 80,   maxAmt: 130,  type: 'expense', frequency: 1 },
  { description: 'Internet bill',      category: 'Utilities',     minAmt: 60,   maxAmt: 60,   type: 'expense', frequency: 1 },
  { description: 'Phone bill',         category: 'Utilities',     minAmt: 45,   maxAmt: 55,   type: 'expense', frequency: 1 },
  { description: 'Pharmacy',           category: 'Healthcare',    minAmt: 15,   maxAmt: 60,   type: 'expense', frequency: 2 },
  { description: 'Online shopping',    category: 'Shopping',      minAmt: 25,   maxAmt: 120,  type: 'expense', frequency: 3 },
];

const insertTx = db.prepare(
  'INSERT INTO transactions (date, description, amount, type, category_id) VALUES (?, ?, ?, ?, ?)',
);

// Seed 4 months: 2026-03 through 2026-06
const MONTHS = [
  { year: 2026, month: 3 },
  { year: 2026, month: 4 },
  { year: 2026, month: 5 },
  { year: 2026, month: 6 },
];

let txCount = 0;
for (const { year, month } of MONTHS) {
  for (const tmpl of TEMPLATES) {
    for (let i = 0; i < tmpl.frequency; i++) {
      const date = randomDay(year, month);
      const amount = rand(tmpl.minAmt, tmpl.maxAmt);
      const catId = tmpl.category === 'Housing' && tmpl.type === 'income'
        ? null  // income has no category
        : catIds[tmpl.category];
      insertTx.run(date, tmpl.description, amount, tmpl.type, catId ?? null);
      txCount++;
    }
  }
}
console.log(`  Transactions inserted: ${txCount}`);

// ── Budgets for 2026-06 ───────────────────────────────────────────────────────
const BUDGETS: Record<string, number> = {
  Housing:       1200,
  Groceries:     500,
  Transport:     250,
  'Dining Out':  200,
  Entertainment: 100,
  Utilities:     200,
  Healthcare:    100,
  Shopping:      200,
};

const insertBudget = db.prepare(
  'INSERT OR REPLACE INTO budgets (category_id, month, amount) VALUES (?, ?, ?)',
);
let budgetCount = 0;
for (const [name, amount] of Object.entries(BUDGETS)) {
  if (catIds[name]) {
    insertBudget.run(catIds[name], '2026-06', amount);
    budgetCount++;
  }
}
console.log(`  Budgets inserted: ${budgetCount}`);
console.log('Seed complete.');
