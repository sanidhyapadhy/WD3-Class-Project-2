import { motion } from "framer-motion";
import "./StatCard.css";

/**
 * Reusable stat/metric card used on Dashboard and Analytics pages.
 *
 * Props:
 * - icon: React icon element
 * - label: metric label text
 * - value: metric value (pre-formatted string)
 * - variant: "income" | "expense" | "balance" | "category"
 */
function StatCard({ icon, label, value, variant = "balance" }) {
  return (
    <motion.div
      className="glass-card stat-card"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className={`stat-card-icon ${variant}`}>{icon}</div>
      <div className="stat-card-info">
        <span className="stat-card-label">{label}</span>
        <span className="stat-card-value">{value}</span>
      </div>
    </motion.div>
  );
}

export default StatCard;
