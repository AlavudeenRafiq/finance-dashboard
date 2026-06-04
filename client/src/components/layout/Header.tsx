import React from 'react';
import MonthSelector from './MonthSelector';

interface Props {
  month: string;
  onMonthChange: (m: string) => void;
  onAddTransaction: () => void;
}

export default function Header({ month, onMonthChange, onAddTransaction }: Props) {
  return (
    <header className="bg-indigo-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">💰</span>
          <h1 className="text-xl font-bold tracking-tight">Finance Dashboard</h1>
        </div>
        <div className="flex items-center gap-4">
          <MonthSelector month={month} onChange={onMonthChange} />
          <button
            onClick={onAddTransaction}
            className="bg-white text-indigo-600 text-sm font-semibold px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors"
          >
            + Add Transaction
          </button>
        </div>
      </div>
    </header>
  );
}
