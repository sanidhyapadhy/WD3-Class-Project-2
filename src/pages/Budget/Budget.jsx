import { useState } from "react";
import { toast } from "react-toastify";
import { useBudget } from "../../hooks/useBudget";
import { useTransactions } from "../../hooks/useTransactions";
import { formatCurrency } from "../../utils/currencyFormatter";
import BudgetCard from "../../components/BudgetCard/BudgetCard";
import "./Budget.css";

// Colors for category bars
const BAR_COLORS = ["#6366f1", "#f43f5e", "#10b981", "#f59e0b", "#06b6d4", "#8b5cf6", "#ec4899", "#14b8a6"];

/**
 * Budget Page — Set monthly budget and see category-wise spending breakdown.
 */
function Budget() {
  const { budget, setBudget, totalSpent, remaining, percentageUsed, isOverBudget } =
    useBudget();
  const { categoryBreakdown } = useTransactions();

  // Local state for the budget input
  const [budgetInput, setBudgetInput] = useState(budget);

  // Handle budget form submission
  const handleSetBudget = (e) => {
    e.preventDefault();
    const value = Number(budgetInput);
    if (value > 0) {
      setBudget(value);
      toast.success("Budget updated!");
    } else {
      toast.error("Please enter a valid budget amount");
    }
  };

  // Sort categories by amount (highest first)
  const sortedCategories = Object.entries(categoryBreakdown).sort(
    (a, b) => b[1] - a[1]
  );

  return (
    <div className="budget-page">
      <h1 className="page-title">Budget Tracking</h1>

      {/* Over Budget Alert */}
      {isOverBudget && (
        <div className="over-budget-alert">
          ⚠️ You have exceeded your monthly budget by {formatCurrency(Math.abs(remaining))}!
        </div>
      )}

      {/* Set Budget Form */}
      <form className="glass-card budget-set-form" onSubmit={handleSetBudget}>
        <label htmlFor="budget-input">Monthly Budget (₹)</label>
        <input
          className="form-input"
          id="budget-input"
          type="number"
          value={budgetInput}
          onChange={(e) => setBudgetInput(e.target.value)}
          min="1"
        />
        <button type="submit" className="btn btn-primary">
          Set Budget
        </button>
      </form>

      {/* Budget Progress Ring */}
      <div className="glass-card">
        <BudgetCard
          budget={budget}
          totalSpent={totalSpent}
          remaining={remaining}
          percentageUsed={percentageUsed}
        />
      </div>

      {/* Category Breakdown */}
      <h3 style={{ marginTop: "var(--spacing-xl)", marginBottom: "var(--spacing-md)" }}>
        Spending by Category
      </h3>
      <div className="budget-category-list">
        {sortedCategories.map(([category, amount], index) => {
          // Calculate bar width as percentage of total spent
          const barWidth = totalSpent > 0 ? (amount / totalSpent) * 100 : 0;

          return (
            <div key={category} className="glass-card budget-category-item">
              <span className="budget-category-name">{category}</span>
              <div className="budget-category-bar">
                <div
                  className="budget-category-bar-fill"
                  style={{
                    width: `${barWidth}%`,
                    background: BAR_COLORS[index % BAR_COLORS.length],
                  }}
                />
              </div>
              <span className="budget-category-amount">
                {formatCurrency(amount)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Budget;
