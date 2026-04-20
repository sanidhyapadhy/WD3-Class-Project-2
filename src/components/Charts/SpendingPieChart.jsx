import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import "./Charts.css";

// Colors for each pie slice
const COLORS = ["#6366f1", "#f43f5e", "#10b981", "#f59e0b", "#06b6d4", "#8b5cf6", "#ec4899", "#14b8a6"];

/**
 * Pie chart showing spending breakdown by category.
 *
 * Props:
 * - data: object like { Food: 3200, Travel: 1800, ... }
 */
function SpendingPieChart({ data }) {
  // Convert the object into an array for Recharts
  const chartData = Object.entries(data).map(([name, value]) => ({
    name,
    value,
  }));

  if (chartData.length === 0) {
    return <p style={{ color: "var(--text-muted)", textAlign: "center" }}>No expense data</p>;
  }

  return (
    <div className="chart-container">
      <h3 className="chart-title">Spending by Category</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)",
              borderRadius: "8px",
              color: "var(--text-primary)",
            }}
            formatter={(value) => [`₹${value.toLocaleString("en-IN")}`, "Amount"]}
          />
          <Legend
            wrapperStyle={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SpendingPieChart;
