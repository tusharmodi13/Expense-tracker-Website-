import { useState } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';

function formatDate(value) {
  if (!value) return '-';
  return new Date(value).toLocaleDateString();
}

function formatAmount(value, type) {
  const prefix = type === 'expense' ? '-' : '+';
  return `${prefix}₹${value.toLocaleString()}`;
}

function TransactionTable() {
  const { filteredTransactions, dispatch } = useExpenses();
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');

  function startEdit(tx) {
    setEditingId(tx.id);
    setEditingTitle(tx.title);
  }

  function saveEdit(id) {
    if (!editingTitle.trim()) return;
    dispatch({ type: 'UPDATE_TRANSACTION', payload: { id, title: editingTitle.trim() } });
    setEditingId(null);
    setEditingTitle('');
  }

  function cancelEdit() {
    setEditingId(null);
    setEditingTitle('');
  }

  function deleteTx(id) {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse text-sm">
        <thead>
          <tr className="bg-lime-400 text-slate-900">
            <th className="border border-purple-500 px-3 py-2 text-left">Title</th>
            <th className="border border-purple-500 px-3 py-2 text-left">Date</th>
            <th className="border border-purple-500 px-3 py-2 text-left">Category</th>
            <th className="border border-purple-500 px-3 py-2 text-left">Type</th>
            <th className="border border-purple-500 px-3 py-2 text-right">Amount</th>
            <th className="border border-purple-500 px-3 py-2 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTransactions.length === 0 && (
            <tr>
              <td
                colSpan={6}
                className="border border-purple-500 px-3 py-4 text-center text-slate-500 bg-slate-50"
              >
                No transactions yet. Add your first one above!
              </td>
            </tr>
          )}

          {filteredTransactions.map((tx) => {
            const isEditing = editingId === tx.id;
            return (
              <tr key={tx.id} className="odd:bg-white even:bg-slate-50">
                <td className="border border-purple-500 px-3 py-2">
                  {isEditing ? (
                    <input
                      type="text"
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      className="w-full border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    />
                  ) : (
                    tx.title
                  )}
                </td>
                <td className="border border-purple-500 px-3 py-2">{formatDate(tx.date)}</td>
                <td className="border border-purple-500 px-3 py-2">{tx.category}</td>
                <td className="border border-purple-500 px-3 py-2">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold text-white ${
                      tx.type === 'expense' ? 'bg-rose-500' : 'bg-emerald-500'
                    }`}
                  >
                    {tx.type === 'expense' ? 'Expense' : 'Income'}
                  </span>
                </td>
                <td className="border border-purple-500 px-3 py-2 text-right">
                  {formatAmount(tx.amount, tx.type)}
                </td>
                <td className="border border-purple-500 px-3 py-2">
                  <div className="flex items-center justify-center gap-2">
                    {isEditing ? (
                      <>
                        <button
                          onClick={() => saveEdit(tx.id)}
                          className="rounded-md bg-emerald-500 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-600"
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="rounded-md bg-slate-300 px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-400"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startEdit(tx)}
                          className="rounded-md bg-emerald-500 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteTx(tx.id)}
                          className="rounded-md bg-rose-600 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-700"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;

