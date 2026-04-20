import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { format, parseISO } from "date-fns";
import "./Charts.css";

/**
 * Line chart showing monthly spending trend.
 *
 * Props:
 * - transactions: array of all transaction objects
 */
function MonthlyTrendChart({ transactions }) {
  // Group expenses by month
  const monthlyData = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      const month = format(parseISO(t.date), "MMM yyyy");
      acc[month] = (acc[month] || 0) + Number(t.amount);
      return acc;
    }, {});

  // Convert to array format for Recharts
  const chartData = Object.entries(monthlyData).map(([month, amount]) => ({
    month,
    amount,
  }));

  if (chartData.length === 0) {
    return <p style={{ color: "var(--text-muted)", textAlign: "center" }}>No trend data</p>;
  }

  return (
    <div className="chart-container">
      <h3 className="chart-title">Monthly Spending Trend</h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" tick={{ fill: "#94a3b8", fontSize: 12 }} />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)",
              borderRadius: "8px",
              color: "var(--text-primary)",
            }}
            formatter={(value) => [`₹${value.toLocaleString("en-IN")}`, "Spent"]}
          />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="#6366f1"
            strokeWidth={3}
            dot={{ fill: "#6366f1", r: 5 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default MonthlyTrendChart;
