import React, { useState, useCallback } from 'react';
import Header from '../components/layout/Header';
import SummaryCards from '../components/SummaryCards';
import SpendingByCategoryChart from '../components/charts/SpendingByCategoryChart';
import BudgetVsActualChart from '../components/charts/BudgetVsActualChart';
import RecentTransactions from '../components/transactions/RecentTransactions';
import TransactionForm from '../components/transactions/TransactionForm';
import BudgetForm from '../components/budgets/BudgetForm';
import { useMonth } from '../hooks/useMonth';
import { useTransactions } from '../hooks/useTransactions';
import { useBudgets } from '../hooks/useBudgets';
import { useSpending, useBudgetVsActual, useSummary } from '../hooks/useAnalytics';
import { useCategories } from '../hooks/useCategories';
import { api } from '../api/client';
import type { Transaction } from '../types';

export default function Dashboard() {
  const { month, setMonth } = useMonth();
  const [txModal, setTxModal] = useState<{ open: true; tx?: Transaction } | { open: false }>({ open: false });
  const [budgetModal, setBudgetModal] = useState(false);

  const categories = useCategories();
  const txData     = useTransactions(month);
  const budgets    = useBudgets(month);
  const spending   = useSpending(month);
  const bva        = useBudgetVsActual(month);
  const summary    = useSummary(month);

  const refetchAll = useCallback(() => {
    txData.refetch();
    budgets.refetch();
    spending.refetch();
    bva.refetch();
    summary.refetch();
  }, [txData, budgets, spending, bva, summary]);

  async function handleDeleteTx(id: number) {
    if (!confirm('Delete this transaction?')) return;
    await api.transactions.delete(id);
    refetchAll();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        month={month}
        onMonthChange={setMonth}
        onAddTransaction={() => setTxModal({ open: true })}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <SummaryCards summary={summary.data} loading={summary.loading} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SpendingByCategoryChart data={spending.data} loading={spending.loading} />
          <BudgetVsActualChart
            data={bva.data}
            loading={bva.loading}
            onSetBudget={() => setBudgetModal(true)}
          />
        </div>

        <RecentTransactions
          transactions={txData.data}
          loading={txData.loading}
          onEdit={(tx) => setTxModal({ open: true, tx })}
          onDelete={handleDeleteTx}
        />
      </main>

      {txModal.open && (
        <TransactionForm
          initial={txModal.tx ?? null}
          categories={categories.data ?? []}
          defaultMonth={month}
          onSave={refetchAll}
          onClose={() => setTxModal({ open: false })}
        />
      )}

      {budgetModal && (
        <BudgetForm
          month={month}
          categories={categories.data ?? []}
          existingBudgets={budgets.data ?? []}
          onSave={() => { bva.refetch(); budgets.refetch(); }}
          onClose={() => setBudgetModal(false)}
        />
      )}
    </div>
  );
}
