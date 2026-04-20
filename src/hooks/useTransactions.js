import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

/**
 * Custom hook to access transaction data and actions from FinanceContext.
 * Provides CRUD operations + computed values like totals and category breakdowns.
 */
export function useTransactions() {
  const { transactions, addTransaction, deleteTransaction, updateTransaction } =
    useContext(FinanceContext);

  // Calculate total income
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  // Calculate total expenses
  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  // Net balance = income - expenses
  const netBalance = totalIncome - totalExpenses;

  // Get spending breakdown by category (only expenses)
  const categoryBreakdown = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});

  // Find the top spending category
  const topCategory = Object.entries(categoryBreakdown).sort(
    (a, b) => b[1] - a[1]
  )[0];

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    totalIncome,
    totalExpenses,
    netBalance,
    categoryBreakdown,
    topCategory: topCategory ? topCategory[0] : "N/A",
  };
}
