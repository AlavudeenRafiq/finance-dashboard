import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts';
import type { SpendingByCategory } from '../../types';

interface Props {
  data: SpendingByCategory[] | null;
  loading: boolean;
}

function fmtUSD(v: number) {
  return `$${v.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export default function SpendingByCategoryChart({ data, loading }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <h2 className="text-sm font-semibold text-gray-700 mb-4">Spending by Category</h2>
      {loading ? (
        <div className="h-56 animate-pulse bg-gray-100 rounded" />
      ) : !data || data.length === 0 ? (
        <p className="text-sm text-gray-400 h-56 flex items-center justify-center">No expense data for this month.</p>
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
            <Tooltip formatter={(v: number) => [fmtUSD(v), 'Total']} />
            <Bar dataKey="total" radius={[4, 4, 0, 0]}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
