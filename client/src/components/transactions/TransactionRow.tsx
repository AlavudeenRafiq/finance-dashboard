import React from 'react';
import type { Transaction } from '../../types';

interface Props {
  tx: Transaction;
  onEdit: (tx: Transaction) => void;
  onDelete: (id: number) => void;
}

export default function TransactionRow({ tx, onEdit, onDelete }: Props) {
  const isExpense = tx.type === 'expense';
  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-4 py-3 text-sm text-gray-500 whitespace-nowrap">{tx.date}</td>
      <td className="px-4 py-3 text-sm font-medium text-gray-800">{tx.description}</td>
      <td className="px-4 py-3 text-sm">
        {tx.category_name ? (
          <span
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium"
            style={{ backgroundColor: `${tx.category_color}22`, color: tx.category_color }}
          >
            {tx.category_name}
          </span>
        ) : (
          <span className="text-gray-400 text-xs">—</span>
        )}
      </td>
      <td className={`px-4 py-3 text-sm font-semibold text-right ${isExpense ? 'text-red-500' : 'text-emerald-600'}`}>
        {isExpense ? '−' : '+'}
        {tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
      </td>
      <td className="px-4 py-3 text-right whitespace-nowrap">
        <button
          onClick={() => onEdit(tx)}
          className="text-xs text-indigo-600 hover:text-indigo-800 mr-3 font-medium"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(tx.id)}
          className="text-xs text-red-500 hover:text-red-700 font-medium"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
