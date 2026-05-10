import React from 'react';

// Format currency using Intl.NumberFormat
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

function ExpenseList({ expenses, onDelete, exchangeRate, currency }) {
  if (expenses.length === 0) {
    return (
      <div className="expense-list-empty">
        <p>No expenses logged yet. Add your first expense!</p>
      </div>
    );
  }

  // Sort by date descending
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="expense-cards">
      {sortedExpenses.map((expense) => {
        const convertedAmount = expense.amount * exchangeRate;
        
        return (
          <div key={expense.id} className="expense-card">
            <div className="expense-info">
              <span className="expense-title">{expense.title}</span>
              <div className="expense-category">
                <span className="category-badge">{expense.category}</span>
                <span>{new Date(expense.date).toLocaleDateString()}</span>
              </div>
            </div>
            
            <div className="expense-actions">
              <span className="expense-amount">
                {formatCurrency(convertedAmount, currency)}
              </span>
              <button 
                onClick={() => onDelete(expense.id)} 
                className="btn-delete"
                aria-label="Delete expense"
                title="Delete expense"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18"></path>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                  <line x1="10" y1="11" x2="10" y2="17"></line>
                  <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ExpenseList;
