import React, { useContext, useState } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';

function TransactionList() {
  const { transactions, deleteTransaction } = useContext(ExpenseContext);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all'
    ? transactions
    : transactions.filter(t => t.type === filter);

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-dark text-white fw-bold">
        📋 Transactions
      </div>
      <div className="card-body">

        <select className="form-select mb-3"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {filtered.map(t => (
          <div key={t.id} className="d-flex justify-content-between mb-2">
            <span>{t.title} ({t.category})</span>
            <span>
              ₹{t.amount}
              <button className="btn btn-sm btn-danger ms-2"
                onClick={() => deleteTransaction(t.id)}>
                X
              </button>
            </span>
          </div>
        ))}

      </div>
    </div>
  );
}

export default TransactionList;