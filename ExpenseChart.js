'use client';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function monthName(i){
  return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i];
}

export default function ExpenseChart({ items }){
  // Group by month for current year
  const now = new Date();
  const year = now.getFullYear();
  const sums = new Array(12).fill(0);
  items.forEach(e => {
    const d = new Date(e.date);
    if (d.getFullYear() === year) {
      sums[d.getMonth()] += Number(e.amount || 0);
    }
  });

  const data = {
    labels: sums.map((_,i)=>monthName(i)),
    datasets: [
      { label: `Monthly Spend ${year}`, data: sums }
    ]
  };

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-3">Monthly Expenses</h2>
      <Bar data={data} />
    </div>
  );
}
