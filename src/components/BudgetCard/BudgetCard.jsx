import { formatCurrency } from "../../utils/currencyFormatter";
import "./BudgetCard.css";

/**
 * Budget progress card with a circular ring visualization.
 *
 * Props:
 * - budget: total monthly budget
 * - totalSpent: amount spent so far
 * - remaining: budget remaining
 * - percentageUsed: 0-100 representing % of budget used
 */
function BudgetCard({ budget, totalSpent, remaining, percentageUsed }) {
  // SVG circle calculations
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentageUsed / 100) * circumference;

  // Color based on usage
  const getColor = () => {
    if (percentageUsed >= 90) return "var(--accent-expense)";
    if (percentageUsed >= 70) return "var(--accent-warning)";
    return "var(--accent-primary)";
  };

  const isOver = totalSpent > budget;

  return (
    <div className="budget-card-wrapper">
      {/* Circular Progress Ring */}
      <div className="budget-ring">
        <svg width="180" height="180">
          <circle className="budget-ring-bg" cx="90" cy="90" r={radius} />
          <circle
            className="budget-ring-fill"
            cx="90"
            cy="90"
            r={radius}
            stroke={getColor()}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="budget-ring-text">
          <div className="budget-ring-percentage">
            {Math.round(percentageUsed)}%
          </div>
          <div className="budget-ring-label">
            {isOver ? "Over Budget!" : "Used"}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="budget-stats">
        <div>
          <div className="budget-stat-value">{formatCurrency(budget)}</div>
          <div className="budget-stat-label">Budget</div>
        </div>
        <div>
          <div className="budget-stat-value spent">{formatCurrency(totalSpent)}</div>
          <div className="budget-stat-label">Spent</div>
        </div>
        <div>
          <div className={`budget-stat-value ${isOver ? "over" : "remaining"}`}>
            {formatCurrency(Math.abs(remaining))}
          </div>
          <div className="budget-stat-label">
            {isOver ? "Over by" : "Remaining"}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BudgetCard;
