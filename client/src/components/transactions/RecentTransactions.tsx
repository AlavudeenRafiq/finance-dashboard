import React, { useState } from 'react';
import type { Transaction } from '../../types';
import TransactionRow from './TransactionRow';

interface Props {
  transactions: Transaction[] | null;
  loading: boolean;
  onEdit: (tx: Transaction) => void;
  onDelete: (id: number) => void;
}

export default function RecentTransactions({ transactions, loading, onEdit, onDelete }: Props) {
  const [query, setQuery] = useState('');

  const filtered = transactions
    ? transactions.filter((tx) =>
        tx.description.toLowerCase().includes(query.toLowerCase()),
      )
    : null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center gap-3">
        <h2 className="text-sm font-semibold text-gray-700 shrink-0">Recent Transactions</h2>
        <div className="relative sm:ml-auto w-full sm:w-64">
          <span className="absolute inset-y-0 left-2.5 flex items-center text-gray-400 pointer-events-none text-xs">
            🔍
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search descriptions…"
            className="w-full pl-7 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute inset-y-0 right-2 flex items-center text-gray-400 hover:text-gray-600 text-xs"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>
      {loading ? (
        <div className="p-5 space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-8 animate-pulse bg-gray-100 rounded" />
          ))}
        </div>
      ) : !filtered || filtered.length === 0 ? (
        <p className="p-5 text-sm text-gray-400">
          {query ? `No transactions matching "${query}".` : 'No transactions for this month.'}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px]">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="px-4 py-2 text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-4 py-2 text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-4 py-2 text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-4 py-2 text-xs font-medium text-gray-500 uppercase text-right">Amount</th>
                <th className="px-4 py-2" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((tx) => (
                <TransactionRow key={tx.id} tx={tx} onEdit={onEdit} onDelete={onDelete} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
