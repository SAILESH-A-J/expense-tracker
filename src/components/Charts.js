import React, { useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext.js';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const COLORS = ['#FF6384', '#36A2EB', '#FFCE56'];

function Charts() {
  const { transactions } = useContext(ExpenseContext);

  const data = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      const found = acc.find(i => i.name === t.category);
      if (found) found.value += t.amount;
      else acc.push({ name: t.category, value: t.amount });
      return acc;
    }, []);

  if (!data.length) return null;

  return (
    <PieChart width={300} height={300}>
      <Pie data={data} dataKey="value">
        {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  );
}

export default Charts;