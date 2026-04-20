import { useState, useEffect } from "react";
import { fetchExchangeRates } from "../services/api";
import { formatCurrency } from "../utils/currencyFormatter";

/**
 * Custom hook for currency formatting and conversion.
 * Fetches exchange rates from API and provides conversion utilities.
 */
export function useCurrency() {
  const [rates, setRates] = useState({});
  const [baseCurrency] = useState("INR");
  const [loading, setLoading] = useState(false);

  // Fetch exchange rates on mount
  useEffect(() => {
    const loadRates = async () => {
      setLoading(true);
      try {
        const data = await fetchExchangeRates(baseCurrency);
        if (data && data.conversion_rates) {
          setRates(data.conversion_rates);
        }
      } catch (error) {
        console.error("Failed to fetch exchange rates:", error);
      } finally {
        setLoading(false);
      }
    };

    loadRates();
  }, [baseCurrency]);

  // Convert amount from base currency to target currency
  const convert = (amount, targetCurrency) => {
    if (!rates[targetCurrency]) return amount;
    return amount * rates[targetCurrency];
  };

  // Format a number as currency string
  const format = (amount, currency = "INR") => {
    return formatCurrency(amount, currency);
  };

  return { rates, baseCurrency, loading, convert, format };
}
