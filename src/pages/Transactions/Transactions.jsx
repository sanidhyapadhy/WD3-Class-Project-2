import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { MdAddCircle } from "react-icons/md";
import { useTransactions } from "../../hooks/useTransactions";
import { useDebounce } from "../../hooks/useDebounce";
import SearchBar from "../../components/SearchBar/SearchBar";
import Filters from "../../components/Filters/Filters";
import TransactionCard from "../../components/TransactionCard/TransactionCard";
import EmptyState from "../../components/EmptyState/EmptyState";
import "./Transactions.css";

/**
 * Transactions Page — Displays all transactions with search, filter, and sort.
 */
function Transactions() {
  const navigate = useNavigate();
  const { transactions, deleteTransaction } = useTransactions();

  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Filter state
  const [filters, setFilters] = useState({
    type: "all",
    category: "All",
    sortBy: "date",
    dateFrom: "",
    dateTo: "",
  });

  // Handle filter changes
  const onFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Handle delete with toast notification
  const handleDelete = (id) => {
    deleteTransaction(id);
    toast.success("Transaction deleted!");
  };

  // Apply search, filters, and sorting using useMemo for performance
  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // 1. Search by title or notes
    if (debouncedSearch) {
      const query = debouncedSearch.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          (t.notes && t.notes.toLowerCase().includes(query))
      );
    }

    // 2. Filter by type
    if (filters.type !== "all") {
      result = result.filter((t) => t.type === filters.type);
    }

    // 3. Filter by category
    if (filters.category !== "All") {
      result = result.filter((t) => t.category === filters.category);
    }

    // 4. Filter by date range
    if (filters.dateFrom) {
      result = result.filter((t) => t.date >= filters.dateFrom);
    }
    if (filters.dateTo) {
      result = result.filter((t) => t.date <= filters.dateTo);
    }

    // 5. Sort
    result.sort((a, b) => {
      if (filters.sortBy === "date") {
        return new Date(b.date) - new Date(a.date);
      }
      if (filters.sortBy === "amount") {
        return Number(b.amount) - Number(a.amount);
      }
      if (filters.sortBy === "category") {
        return a.category.localeCompare(b.category);
      }
      return 0;
    });

    return result;
  }, [transactions, debouncedSearch, filters]);

  return (
    <div className="transactions-page">
      {/* Header */}
      <div className="transactions-header">
        <h1 className="page-title" style={{ marginBottom: 0 }}>
          Transactions
        </h1>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/transactions/new")}
          id="add-transaction-btn"
        >
          <MdAddCircle /> Add Transaction
        </button>
      </div>

      {/* Search + Filters */}
      <div className="transactions-controls">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <Filters filters={filters} onFilterChange={onFilterChange} />
      </div>

      {/* Results count */}
      <p className="transactions-count">
        Showing {filteredTransactions.length} of {transactions.length} transactions
      </p>

      {/* Transaction List */}
      <div className="transactions-list">
        {filteredTransactions.length === 0 ? (
          <EmptyState message="No transactions match your filters." />
        ) : (
          filteredTransactions.map((t) => (
            <TransactionCard
              key={t.id}
              transaction={t}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Transactions;
