import { Link } from "react-router-dom";
import { FiArrowDownLeft, FiArrowUpRight, FiDollarSign } from "react-icons/fi";
import { MdCategory } from "react-icons/md";
import { useTransactions } from "../../hooks/useTransactions";
import { useBudget } from "../../hooks/useBudget";
import { formatCurrency } from "../../utils/currencyFormatter";
import StatCard from "../../components/StatCard/StatCard";
import BudgetCard from "../../components/BudgetCard/BudgetCard";
import SpendingPieChart from "../../components/Charts/SpendingPieChart";
import MonthlyTrendChart from "../../components/Charts/MonthlyTrendChart";
import TransactionCard from "../../components/TransactionCard/TransactionCard";
import EmptyState from "../../components/EmptyState/EmptyState";
import "./Dashboard.css";

/**
 * Dashboard Page — Shows an overview of finances:
 * - Key metric cards (income, expense, balance, top category)
 * - Pie chart + trend chart
 * - Recent transactions + budget progress
 */
function Dashboard() {
  const {
    transactions,
    deleteTransaction,
    totalIncome,
    totalExpenses,
    netBalance,
    categoryBreakdown,
    topCategory,
  } = useTransactions();

  const { budget, totalSpent, remaining, percentageUsed } = useBudget();

  // Get the 5 most recent transactions
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="dashboard-page">
      <h1 className="page-title">Dashboard</h1>

      {/* Stats Row */}
      <div className="dashboard-stats">
        <StatCard
          icon={<FiArrowDownLeft />}
          label="Total Income"
          value={formatCurrency(totalIncome)}
          variant="income"
        />
        <StatCard
          icon={<FiArrowUpRight />}
          label="Total Expenses"
          value={formatCurrency(totalExpenses)}
          variant="expense"
        />
        <StatCard
          icon={<FiDollarSign />}
          label="Net Balance"
          value={formatCurrency(netBalance)}
          variant="balance"
        />
        <StatCard
          icon={<MdCategory />}
          label="Top Category"
          value={topCategory}
          variant="category"
        />
      </div>

      {/* Charts Row */}
      <div className="dashboard-charts">
        <div className="glass-card">
          <SpendingPieChart data={categoryBreakdown} />
        </div>
        <div className="glass-card">
          <MonthlyTrendChart transactions={transactions} />
        </div>
      </div>

      {/* Bottom Row: Recent Transactions + Budget */}
      <div className="dashboard-bottom">
        <div className="dashboard-recent">
          <div className="dashboard-recent-header">
            <h3>Recent Transactions</h3>
            <Link to="/transactions">View All →</Link>
          </div>
          {recentTransactions.length === 0 ? (
            <EmptyState message="No transactions yet" />
          ) : (
            recentTransactions.map((t) => (
              <TransactionCard
                key={t.id}
                transaction={t}
                onDelete={deleteTransaction}
              />
            ))
          )}
        </div>

        <div className="dashboard-budget-mini">
          <h3>Budget Overview</h3>
          <div className="glass-card">
            <BudgetCard
              budget={budget}
              totalSpent={totalSpent}
              remaining={remaining}
              percentageUsed={percentageUsed}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
