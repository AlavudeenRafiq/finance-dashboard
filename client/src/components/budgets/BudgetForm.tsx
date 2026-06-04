import React, { useState, useEffect } from 'react';
import type { Category, Budget } from '../../types';
import { api } from '../../api/client';

interface Props {
  month: string;
  categories: Category[];
  existingBudgets: Budget[];
  onSave: () => void;
  onClose: () => void;
}

export default function BudgetForm({ month, categories, existingBudgets, onSave, onClose }: Props) {
  const [categoryId, setCategoryId] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Pre-fill amount if an existing budget exists for selected category
  useEffect(() => {
    if (!categoryId) { setAmount(''); return; }
    const existing = existingBudgets.find((b) => b.category_id === Number(categoryId));
    setAmount(existing ? String(existing.amount) : '');
  }, [categoryId, existingBudgets]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!categoryId) { setError('Select a category.'); return; }
    if (isNaN(amt) || amt <= 0) { setError('Amount must be a positive number.'); return; }
    setSaving(true);
    setError(null);
    try {
      await api.budgets.upsert(Number(categoryId), month, amt);
      onSave();
      onClose();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Save failed');
      setSaving(false);
    }
  }

  const fmtMonth = new Date(`${month}-02`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-base font-semibold text-gray-800 mb-1">Set Budget</h2>
        <p className="text-xs text-gray-400 mb-5">{fmtMonth}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
            <select
              value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              <option value="">— Select —</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Monthly Budget ($)</label>
            <input
              type="number" min="1" step="1" value={amount}
              onChange={(e) => setAmount(e.target.value)} required
              placeholder="0"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <div className="flex justify-end gap-3 pt-1">
            <button type="button" onClick={onClose} className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2">
              Cancel
            </button>
            <button
              type="submit" disabled={saving}
              className="bg-indigo-600 text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
            >
              {saving ? 'Saving…' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
