import { useNavigate } from "react-router-dom";
import { MdInbox } from "react-icons/md";
import "./EmptyState.css";

/**
 * Empty state component shown when there are no items to display.
 *
 * Props:
 * - message: text to display
 * - showAction: whether to show "Add Transaction" button
 */
function EmptyState({ message = "No transactions found.", showAction = true }) {
  const navigate = useNavigate();

  return (
    <div className="empty-state">
      <MdInbox className="empty-state-icon" />
      <p className="empty-state-text">{message}</p>
      {showAction && (
        <button
          className="btn btn-primary"
          onClick={() => navigate("/transactions/new")}
        >
          Add Transaction
        </button>
      )}
    </div>
  );
}

export default EmptyState;
