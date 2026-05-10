import { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import SummaryPanel from './components/SummaryPanel';
import CurrencyConverter from './components/CurrencyConverter';

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [baseCurrency, setBaseCurrency] = useState('INR');
  const [targetCurrency, setTargetCurrency] = useState('INR');
  const [exchangeRate, setExchangeRate] = useState(1);

  // Save expenses to localStorage when they change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const handleAddExpense = (expense) => {
    setExpenses(prev => [...prev, expense]);
  };

  const handleDeleteExpense = (id) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  const handleCurrencyChange = (rate, newTargetCurrency) => {
    setExchangeRate(rate);
    setTargetCurrency(newTargetCurrency);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Expense Tracker</h1>
      </header>
      
      <main className="main-content">
        <section className="left-panel">
          <ExpenseForm onAddExpense={handleAddExpense} />
          <SummaryPanel 
            expenses={expenses} 
            exchangeRate={exchangeRate} 
            currency={targetCurrency} 
          />
        </section>
        
        <section className="right-panel">
          <div className="controls-row">
            <h2>Transactions</h2>
            <CurrencyConverter 
              baseCurrency={baseCurrency}
              onCurrencyChange={handleCurrencyChange} 
            />
          </div>
          <ExpenseList 
            expenses={expenses} 
            onDelete={handleDeleteExpense}
            exchangeRate={exchangeRate}
            currency={targetCurrency}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
