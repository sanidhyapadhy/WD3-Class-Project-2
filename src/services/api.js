import axios from "axios";

// Base URL for the Exchange Rate API
const API_KEY = import.meta.env.VITE_EXCHANGE_API_KEY || "";
const EXCHANGE_API_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest`;

/**
 * Fetches exchange rates for a given base currency.
 * Uses the free exchangerate-api.com endpoint.
 *
 * @param {string} baseCurrency - The base currency code (e.g., "INR")
 * @returns {object} - API response with conversion_rates
 */
export async function fetchExchangeRates(baseCurrency = "INR") {
  if (!API_KEY) {
    console.error("Missing VITE_EXCHANGE_API_KEY in .env file");
    return null;
  }
  
  try {
    const response = await axios.get(`${EXCHANGE_API_URL}/${baseCurrency}`);
    return response.data;
  } catch (error) {
    console.error("Exchange rate API error:", error);
    return null;
  }
}
