import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { format, parseISO } from "date-fns";
import "./Charts.css";

/**
 * Bar chart comparing income vs expenses by month.
 *
 * Props:
 * - transactions: array of all transaction objects
 */
function IncomeExpenseBarChart({ transactions }) {
  // Group by month and separate income/expense
  const monthlyData = {};

  transactions.forEach((t) => {
    const month = format(parseISO(t.date), "MMM yyyy");
    if (!monthlyData[month]) {
      monthlyData[month] = { month, income: 0, expense: 0 };
    }
    if (t.type === "income") {
      monthlyData[month].income += Number(t.amount);
    } else {
      monthlyData[month].expense += Number(t.amount);
    }
  });

  const chartData = Object.values(monthlyData);

  if (chartData.length === 0) {
    return <p style={{ color: "var(--text-muted)", textAlign: "center" }}>No data</p>;
  }

  return (
    <div className="chart-container">
      <h3 className="chart-title">Income vs Expenses</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={chartData}>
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
            formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
          />
          <Legend wrapperStyle={{ color: "var(--text-secondary)", fontSize: "0.8rem" }} />
          <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expense" fill="#f43f5e" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default IncomeExpenseBarChart;
