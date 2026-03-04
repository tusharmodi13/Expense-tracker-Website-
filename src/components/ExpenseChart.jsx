import { useMemo } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Legend, Tooltip } from 'chart.js';
import { useExpenses } from '../context/ExpenseContext.jsx';

ChartJS.register(ArcElement, Tooltip, Legend);

const chartColors = ['#22c55e', '#f97316', '#3b82f6', '#e11d48', '#a855f7', '#14b8a6'];

function ExpenseChart() {
  const { categoryTotals } = useExpenses();

  const { data, options } = useMemo(() => {
    const labels = Object.keys(categoryTotals);
    const values = Object.values(categoryTotals);

    return {
      data: {
        labels: labels.length ? labels : ['No expenses'],
        datasets: [
          {
            data: labels.length ? values : [1],
            backgroundColor: chartColors.slice(0, labels.length || 1),
            borderWidth: 1,
          },
        ],
      },
      options: {
        plugins: {
          legend: {
            position: 'bottom',
          },
        },
      },
    };
  }, [categoryTotals]);

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-slate-800">Expenses by category</h2>
      <div className="mx-auto max-w-xs">
        <Pie data={data} options={options} />
      </div>
    </div>
  );
}

export default ExpenseChart;

