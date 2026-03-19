import React, { useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext.js';

function Summary() {
  const { transactions, budget } = useContext(ExpenseContext);

  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;
  const isOverBudget = budget > 0 && expense > budget;

  return (
    <div className="row mb-4">
      <div className="col-md-4">
        <div className="card text-white bg-success">
          <div className="card-body text-center">
            <h6>Total Income</h6>
            <h4>₹{income.toLocaleString()}</h4>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card text-white bg-danger">
          <div className="card-body text-center">
            <h6>Total Expense</h6>
            <h4>₹{expense.toLocaleString()}</h4>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className={`card text-white ${balance >= 0 ? 'bg-primary' : 'bg-warning'}`}>
          <div className="card-body text-center">
            <h6>Balance</h6>
            <h4>₹{balance.toLocaleString()}</h4>
          </div>
        </div>
      </div>

      {isOverBudget && (
        <div className="col-12 mt-2">
          <div className="alert alert-warning text-center fw-bold">
            ⚠️ Budget Exceeded! ₹{(expense - budget).toLocaleString()} over limit!
          </div>
        </div>
      )}
    </div>
  );
}

export default Summary;