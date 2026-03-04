import { useExpenses } from '../context/ExpenseContext.jsx';

function formatCurrency(value) {
  return value.toLocaleString(undefined, {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });
}

function SummaryCards() {
  const {
    summary: { totalIncome, totalExpense, balance },
  } = useExpenses();

  return (
    <section className="grid gap-4 md:grid-cols-3">
      <div className="rounded-xl border-2 border-emerald-400 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-600 mb-1">Total Income</h3>
        <p className="text-2xl font-bold text-emerald-600">{formatCurrency(totalIncome)}</p>
      </div>

      <div className="rounded-xl border-2 border-rose-400 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-600 mb-1">Total Expense</h3>
        <p className="text-2xl font-bold text-rose-600">{formatCurrency(totalExpense)}</p>
      </div>

      <div className="rounded-xl border-2 border-indigo-400 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-600 mb-1">Balance</h3>
        <p className="text-2xl font-bold text-indigo-600">{formatCurrency(balance)}</p>
      </div>
    </section>
  );
}

export default SummaryCards;

