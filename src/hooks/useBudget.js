import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

/**
 * Custom hook for budget calculations.
 * Returns budget amount, total spent, remaining, and percentage used.
 */
export function useBudget() {
  const { transactions, budget, setBudget } = useContext(FinanceContext);

  // Total spending this month (all expenses)
  const totalSpent = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  // How much budget is remaining
  const remaining = budget - totalSpent;

  // Percentage of budget used (capped at 100 for display)
  const percentageUsed = budget > 0 ? Math.min((totalSpent / budget) * 100, 100) : 0;

  // Is the user over budget?
  const isOverBudget = totalSpent > budget;

  return {
    budget,
    setBudget,
    totalSpent,
    remaining,
    percentageUsed,
    isOverBudget,
  };
}
