import React, { createContext, useState, useEffect } from 'react';

// Create Context
export const ExpenseContext = createContext();

// Provider Component
export const ExpenseProvider = ({ children }) => {

  // Load transactions from localStorage
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  // Load budget from localStorage
  const [budget, setBudget] = useState(() => {
    return localStorage.getItem('budget') || 0;
  });

  // Save transactions to localStorage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Save budget to localStorage
  useEffect(() => {
    localStorage.setItem('budget', budget);
  }, [budget]);

  // Add Transaction
  const addTransaction = (transaction) => {
    setTransactions([
      ...transactions,
      {
        ...transaction,
        id: Date.now(),
      },
    ]);
  };

  // Delete Transaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <ExpenseContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
        budget,
        setBudget,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};