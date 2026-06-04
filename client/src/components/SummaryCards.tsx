import React from 'react';
import type { MonthlySummary } from '../types';

function fmt(n: number) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

interface CardProps { label: string; value: string; color: string; }
function Card({ label, value, color }: CardProps) {
  return (
    <div className={`rounded-xl p-5 shadow-sm border border-gray-100 bg-white`}>
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

interface Props {
  summary: MonthlySummary | null;
  loading: boolean;
}

export default function SummaryCards({ summary, loading }: Props) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-xl p-5 shadow-sm border border-gray-100 bg-white animate-pulse h-20" />
        ))}
      </div>
    );
  }
  const s = summary ?? { income: 0, expenses: 0, net: 0 };
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card label="Income"   value={fmt(s.income)}   color="text-emerald-600" />
      <Card label="Expenses" value={fmt(s.expenses)}  color="text-red-500" />
      <Card label="Net"      value={fmt(s.net)}        color={s.net >= 0 ? 'text-indigo-600' : 'text-red-600'} />
    </div>
  );
}
