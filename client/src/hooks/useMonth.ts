import { useState } from 'react';

function currentMonth(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function useMonth() {
  const [month, setMonth] = useState(currentMonth);
  return { month, setMonth };
}
