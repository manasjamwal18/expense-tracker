import React from 'react';
import { formatCurrency } from './ExpenseList';

function SummaryPanel({ expenses, exchangeRate, currency }) {
  // Calculate total expense
  const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const convertedTotal = total * exchangeRate;

  // Calculate breakdown by category
  const breakdown = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  // Sort categories by amount descending
  const sortedBreakdown = Object.entries(breakdown).sort(([, a], [, b]) => b - a);

  return (
    <div className="card">
      <h2 className="card-title text-center">Total Balance</h2>
      <div className="summary-total">
        {formatCurrency(convertedTotal, currency)}
      </div>

      {expenses.length > 0 && (
        <>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--color-text-muted)' }}>
            Spending Breakdown
          </h3>
          <div className="summary-breakdown">
            {sortedBreakdown.map(([category, amount]) => {
              const convertedAmount = amount * exchangeRate;
              return (
                <div key={category} className="breakdown-item">
                  <div className="breakdown-category">
                    <span className="breakdown-category-color"></span>
                    {category}
                  </div>
                  <span className="breakdown-amount">
                    {formatCurrency(convertedAmount, currency)}
                  </span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default SummaryPanel;
