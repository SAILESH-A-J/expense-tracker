import React, { useState, useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext.js';

const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Salary', 'Other'];

function TransactionForm() {
  const { addTransaction } = useContext(ExpenseContext);

  const [form, setForm] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) return;

    addTransaction({
      ...form,
      amount: Number(form.amount),
    });

    setForm({
      title: '',
      amount: '',
      type: 'expense',
      category: 'Food',
      date: new Date().toISOString().split('T')[0],
    });
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-dark text-white fw-bold">
        ➕ Add Transaction
      </div>
      <div className="card-body">

        <input type="text" name="title" className="form-control mb-2"
          value={form.title} onChange={handleChange} placeholder="Title" />

        <input type="number" name="amount" className="form-control mb-2"
          value={form.amount} onChange={handleChange} placeholder="Amount" />

        <select name="type" className="form-select mb-2"
          value={form.type} onChange={handleChange}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <select name="category" className="form-select mb-2"
          value={form.category} onChange={handleChange}>
          {CATEGORIES.map(cat => <option key={cat}>{cat}</option>)}
        </select>

        <input type="date" name="date" className="form-control mb-2"
          value={form.date} onChange={handleChange} />

        <button className="btn btn-dark w-100" onClick={handleSubmit}>
          Add Transaction
        </button>

      </div>
    </div>
  );
}

export default TransactionForm;