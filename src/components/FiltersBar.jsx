import { useExpenses } from '../context/ExpenseContext.jsx';

const categories = ['all', 'Food', 'Travel', 'Bills', 'Shopping', 'Other'];

function FiltersBar() {
  const {
    state: { filters },
    dispatch,
    monthOptions,
  } = useExpenses();

  function handleCategoryChange(e) {
    dispatch({ type: 'SET_FILTERS', payload: { category: e.target.value } });
  }

  function handleMonthChange(e) {
    dispatch({ type: 'SET_FILTERS', payload: { month: e.target.value } });
  }

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-4">
      <h2 className="text-lg font-semibold text-slate-800">Transactions</h2>
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-600">Month:</span>
          <select
            value={filters.month}
            onChange={handleMonthChange}
            className="border rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            <option value="all">All</option>
            {monthOptions.map((m) => (
              <option key={m.key} value={m.key}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-600">Category:</span>
          <select
            value={filters.category}
            onChange={handleCategoryChange}
            className="border rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === 'all' ? 'All' : c}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default FiltersBar;

