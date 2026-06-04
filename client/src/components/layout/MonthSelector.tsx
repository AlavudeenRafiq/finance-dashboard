import React from 'react';

interface Props {
  month: string;          // YYYY-MM
  onChange: (m: string) => void;
}

function fmt(month: string): string {
  const [y, m] = month.split('-');
  return new Date(Number(y), Number(m) - 1, 1)
    .toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function add(month: string, delta: number): string {
  const [y, m] = month.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export default function MonthSelector({ month, onChange }: Props) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onChange(add(month, -1))}
        className="p-1 rounded hover:bg-white/20 transition-colors"
        aria-label="Previous month"
      >
        ‹
      </button>
      <span className="text-sm font-semibold w-36 text-center">{fmt(month)}</span>
      <button
        onClick={() => onChange(add(month, 1))}
        className="p-1 rounded hover:bg-white/20 transition-colors"
        aria-label="Next month"
      >
        ›
      </button>
    </div>
  );
}
