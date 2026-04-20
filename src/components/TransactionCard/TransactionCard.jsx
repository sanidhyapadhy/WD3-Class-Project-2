import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiEdit2, FiTrash2, FiArrowUpRight, FiArrowDownLeft } from "react-icons/fi";
import { MdLoop } from "react-icons/md";
import { formatCurrency, formatDate } from "../../utils/currencyFormatter";
import "./TransactionCard.css";

/**
 * Displays a single transaction as a card.
 *
 * Props:
 * - transaction: the transaction object
 * - onDelete: callback to delete this transaction
 */
function TransactionCard({ transaction, onDelete }) {
  const navigate = useNavigate();

  const { id, title, amount, category, type, date, recurring } = transaction;
  const isIncome = type === "income";

  return (
    <motion.div
      className="glass-card transaction-card"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      layout
    >
      {/* Left side: icon + info */}
      <div className="transaction-card-left">
        <div className={`transaction-icon ${type}`}>
          {isIncome ? <FiArrowDownLeft /> : <FiArrowUpRight />}
        </div>
        <div className="transaction-info">
          <div className="transaction-title">
            {title}
            {recurring && <MdLoop className="recurring-icon" title="Recurring" />}
          </div>
          <div className="transaction-meta">
            <span className="badge badge-category">{category}</span>
            <span>{formatDate(date)}</span>
          </div>
        </div>
      </div>

      {/* Right side: amount + actions */}
      <div className="transaction-card-right">
        <span className={`transaction-amount ${type}`}>
          {isIncome ? "+" : "-"}{formatCurrency(amount)}
        </span>
        <div className="transaction-actions">
          <button
            onClick={() => navigate(`/transactions/new?edit=${id}`)}
            title="Edit"
          >
            <FiEdit2 />
          </button>
          <button
            className="delete-btn"
            onClick={() => onDelete(id)}
            title="Delete"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default TransactionCard;
