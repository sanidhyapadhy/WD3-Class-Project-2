import { useState } from "react";
import { FiArrowDownLeft, FiArrowUpRight, FiDollarSign } from "react-icons/fi";
import { MdCategory } from "react-icons/md";
import { useTransactions } from "../../hooks/useTransactions";
import { useCurrency } from "../../hooks/useCurrency";
import { formatCurrency } from "../../utils/currencyFormatter";
import StatCard from "../../components/StatCard/StatCard";
import SpendingPieChart from "../../components/Charts/SpendingPieChart";
import MonthlyTrendChart from "../../components/Charts/MonthlyTrendChart";
import IncomeExpenseBarChart from "../../components/Charts/IncomeExpenseBarChart";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import "./Analytics.css";

// Common currencies for the converter
const CURRENCIES = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "SGD", "AED"];

/**
 * Analytics Page — Detailed financial analytics with all charts,
 * category breakdown table, and a currency converter widget.
 */
function Analytics() {
  const {
    transactions,
    totalIncome,
    totalExpenses,
    netBalance,
    categoryBreakdown,
    topCategory,
  } = useTransactions();

  const { rates, loading: ratesLoading, convert } = useCurrency();

  // Currency converter state
  const [convertAmount, setConvertAmount] = useState(1000);
  const [targetCurrency, setTargetCurrency] = useState("USD");

  // Sorted category breakdown for the table
  const sortedCategories = Object.entries(categoryBreakdown).sort(
    (a, b) => b[1] - a[1]
  );

  return (
    <div className="analytics-page">
      <h1 className="page-title">Analytics</h1>

      {/* Key Metrics */}
      <div className="analytics-stats">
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
      <div className="analytics-charts">
        <div className="glass-card">
          <SpendingPieChart data={categoryBreakdown} />
        </div>
        <div className="glass-card">
          <MonthlyTrendChart transactions={transactions} />
        </div>
      </div>

      {/* Income vs Expense Bar Chart (full width) */}
      <div className="glass-card analytics-full-chart">
        <IncomeExpenseBarChart transactions={transactions} />
      </div>

      {/* Bottom Section: Category Table + Currency Converter */}
      <div className="analytics-charts">
        {/* Category Breakdown Table */}
        <div className="glass-card category-table-wrapper">
          <h3>Category Breakdown</h3>
          <table className="category-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Amount</th>
                <th>% of Total</th>
              </tr>
            </thead>
            <tbody>
              {sortedCategories.map(([category, amount]) => (
                <tr key={category}>
                  <td>{category}</td>
                  <td>{formatCurrency(amount)}</td>
                  <td>
                    {totalExpenses > 0
                      ? ((amount / totalExpenses) * 100).toFixed(1)
                      : 0}
                    %
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Currency Converter */}
        <div className="glass-card currency-converter">
          <h3>💱 Currency Converter</h3>
          {ratesLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="converter-form">
              <div className="converter-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="convert-amount">Amount (₹)</label>
                  <input
                    className="form-input"
                    id="convert-amount"
                    type="number"
                    value={convertAmount}
                    onChange={(e) => setConvertAmount(Number(e.target.value))}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="target-currency">To Currency</label>
                  <select
                    className="form-select"
                    id="target-currency"
                    value={targetCurrency}
                    onChange={(e) => setTargetCurrency(e.target.value)}
                  >
                    {CURRENCIES.map((cur) => (
                      <option key={cur} value={cur}>{cur}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="converter-result">
                ₹{convertAmount.toLocaleString("en-IN")} ={" "}
                {rates[targetCurrency]
                  ? `${targetCurrency} ${convert(convertAmount, targetCurrency).toFixed(2)}`
                  : "Rate unavailable"}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Analytics;
