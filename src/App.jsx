import AddTransactionForm from './components/AddTransactionForm.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import FiltersBar from './components/FiltersBar.jsx';
import TransactionTable from './components/TransactionTable.jsx';
import ExpenseChart from './components/ExpenseChart.jsx';

function App() {
  return (
    <div className="w-full px-2 py-6 sm:px-4">
      <header className="w-full max-w-5xl mx-auto mb-6 text-center">
        <h1 className="text-5xl font-bold tracking-wide mb-3">Personal Expense Tracker</h1>
      </header>

      <main className="w-full max-w-5xl mx-auto space-y-8">
        <section className="border-4 border-orange-400 rounded-xl bg-white shadow p-6">
          <h2 className="text-xl font-semibold mb-4 text-slate-800 text-left">
            Create your transaction
          </h2>
          <AddTransactionForm />
        </section>

        <SummaryCards />

        <section className="bg-white rounded-xl shadow-md p-4 border border-purple-300">
          <FiltersBar />
          <TransactionTable />
        </section>

        <section className="bg-white rounded-xl shadow-md p-4 border border-sky-300">
          <ExpenseChart />
        </section>
      </main>
    </div>
  );
}

export default App;

