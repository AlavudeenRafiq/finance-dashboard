import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer,
} from 'recharts';
import type { BudgetVsActual } from '../../types';

interface Props {
  data: BudgetVsActual[] | null;
  loading: boolean;
  onSetBudget?: () => void;
}

function fmtUSD(v: number) {
  return `$${v.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export default function BudgetVsActualChart({ data, loading, onSetBudget }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-gray-700">Budget vs. Actual</h2>
        {onSetBudget && (
          <button
            onClick={onSetBudget}
            className="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
          >
            Set Budget
          </button>
        )}
      </div>
      {loading ? (
        <div className="h-56 animate-pulse bg-gray-100 rounded" />
      ) : !data || data.length === 0 ? (
        <p className="text-sm text-gray-400 h-56 flex items-center justify-center">
          No budgets or expenses this month.{' '}
          {onSetBudget && <button onClick={onSetBudget} className="ml-1 text-indigo-500 underline">Set a budget.</button>}
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 40 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            <XAxis
              dataKey="category"
              tick={{ fontSize: 11, fill: '#6b7280' }}
              angle={-30}
              textAnchor="end"
              interval={0}
            />
            <YAxis tickFormatter={fmtUSD} tick={{ fontSize: 11, fill: '#6b7280' }} width={64} />
            <Tooltip formatter={(v: number) => fmtUSD(v)} />
            <Legend wrapperStyle={{ paddingTop: 8, fontSize: 12 }} />
            <Bar dataKey="budget" name="Budget"  fill="#a5b4fc" radius={[4, 4, 0, 0]} />
            <Bar dataKey="actual" name="Actual"  fill="#6366f1" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
