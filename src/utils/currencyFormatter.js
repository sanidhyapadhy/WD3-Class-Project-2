import { format, parseISO } from "date-fns";

/**
 * Formats a number as a currency string.
 *
 * @param {number} amount - The amount to format
 * @param {string} currency - Currency code (default "INR")
 * @returns {string} - Formatted currency string like "₹50,000.00"
 */
export function formatCurrency(amount, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats a date string into a readable format.
 *
 * @param {string} dateString - ISO date string (e.g., "2026-03-15")
 * @returns {string} - Formatted date like "15 Mar 2026"
 */
export function formatDate(dateString) {
  try {
    return format(parseISO(dateString), "dd MMM yyyy");
  } catch {
    return dateString;
  }
}
