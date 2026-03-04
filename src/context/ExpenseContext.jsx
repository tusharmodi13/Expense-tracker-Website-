import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const ExpenseContext = createContext(null);

const STORAGE_KEY = 'expense-tracker-transactions';

const initialState = {
  transactions: [],
  filters: {
    month: 'all',
    category: 'all',
  },
};

function expenseReducer(state, action) {
  switch (action.type) {
    case 'LOAD_FROM_STORAGE':
      return {
        ...state,
        transactions: action.payload || [],
      };
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((tx) =>
          tx.id === action.payload.id ? { ...tx, ...action.payload } : tx,
        ),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((tx) => tx.id !== action.payload),
      };
    case 'SET_FILTERS':
      return {
        ...state,
        filters: {
          ...state.filters,
          ...action.payload,
        },
      };
    default:
      return state;
  }
}

export function ExpenseProvider({ children }) {
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        dispatch({ type: 'LOAD_FROM_STORAGE', payload: parsed });
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.transactions));
  }, [state.transactions]);

  const value = useMemo(() => {
    const totalIncome = state.transactions
      .filter((tx) => tx.type === 'income')
      .reduce((sum, tx) => sum + tx.amount, 0);

    const totalExpense = state.transactions
      .filter((tx) => tx.type === 'expense')
      .reduce((sum, tx) => sum + tx.amount, 0);

    const balance = totalIncome - totalExpense;

    const filteredTransactions = state.transactions.filter((tx) => {
      const matchesCategory =
        state.filters.category === 'all' || tx.category === state.filters.category;

      const matchesMonth =
        state.filters.month === 'all' ||
        (tx.date &&
          new Date(tx.date).getMonth() ===
            ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(
              state.filters.month,
            ));

      return matchesCategory && matchesMonth;
    });

    const categoryTotals = filteredTransactions.reduce((acc, tx) => {
      if (tx.type !== 'expense') return acc;
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {});

    const monthsWithData = Array.from(
      new Set(
        state.transactions
          .filter((tx) => tx.date)
          .map((tx) => new Date(tx.date).getMonth()),
      ),
    ).sort((a, b) => a - b);

    const monthOptions = monthsWithData.map((m) => {
      const key = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'][m];
      const label = new Date(2020, m).toLocaleString('default', { month: 'long' });
      return { key, label };
    });

    return {
      state,
      dispatch,
      summary: {
        totalIncome,
        totalExpense,
        balance,
      },
      filteredTransactions,
      categoryTotals,
      monthOptions,
    };
  }, [state]);

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
}

export function useExpenses() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) {
    throw new Error('useExpenses must be used within ExpenseProvider');
  }
  return ctx;
}

