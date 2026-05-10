import { useState, useEffect } from 'react';

// Using Frankfurter API: https://www.frankfurter.app/docs/
const SUPPORTED_CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD', 'JPY'];

function CurrencyConverter({ baseCurrency = 'INR', onCurrencyChange }) {
  const [targetCurrency, setTargetCurrency] = useState('INR');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // If target is same as base, rate is 1
    if (baseCurrency === targetCurrency) {
      onCurrencyChange(1, targetCurrency);
      setError(null);
      return;
    }

    const fetchExchangeRate = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await fetch(
          `https://open.er-api.com/v6/latest/${baseCurrency}`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch exchange rate');
        }

        const data = await response.json();
        const rate = data.rates[targetCurrency];
        
        if (!rate) throw new Error('Currency not found');
        
        onCurrencyChange(rate, targetCurrency);
      } catch (err) {
        console.error('Error fetching currency:', err);
        setError('Currency conversion unavailable');
        onCurrencyChange(1, baseCurrency); 
      } finally {
        setIsLoading(false);
      }
    };

    // Debounce or call directly
    fetchExchangeRate();
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseCurrency, targetCurrency]); // Intentionally omitting onCurrencyChange from deps to avoid loops

  const handleChange = (e) => {
    setTargetCurrency(e.target.value);
  };

  return (
    <div className="currency-converter">
      <label htmlFor="currency">Currency:</label>
      <select 
        id="currency" 
        value={targetCurrency} 
        onChange={handleChange}
        className="currency-select"
        disabled={isLoading}
      >
        {SUPPORTED_CURRENCIES.map(curr => (
          <option key={curr} value={curr}>{curr}</option>
        ))}
      </select>
      
      {isLoading && <span className="loading-state">Loading...</span>}
      {error && !isLoading && <span className="error-state">{error}</span>}
    </div>
  );
}

export default CurrencyConverter;
