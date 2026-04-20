import "./Filters.css";

// List of expense categories
const CATEGORIES = [
  "All",
  "Food",
  "Travel",
  "Rent",
  "Shopping",
  "Entertainment",
  "Health",
  "Utilities",
  "Subscriptions",
];

/**
 * Filters component for the Transactions page.
 * Provides category, type, date range, and sort controls.
 *
 * Props:
 * - filters: current filter state object
 * - onFilterChange: callback to update a single filter key
 */
function Filters({ filters, onFilterChange }) {
  return (
    <div className="filters-container">
      {/* Transaction Type Toggle */}
      <div className="filter-type-group">
        {["all", "income", "expense"].map((type) => (
          <button
            key={type}
            className={`filter-type-btn ${filters.type === type ? "active" : ""}`}
            onClick={() => onFilterChange("type", type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Category Dropdown */}
      <select
        className="filter-select"
        value={filters.category}
        onChange={(e) => onFilterChange("category", e.target.value)}
        id="filter-category"
      >
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Sort Dropdown */}
      <select
        className="filter-select"
        value={filters.sortBy}
        onChange={(e) => onFilterChange("sortBy", e.target.value)}
        id="filter-sort"
      >
        <option value="date">Sort by Date</option>
        <option value="amount">Sort by Amount</option>
        <option value="category">Sort by Category</option>
      </select>

      {/* Date Range */}
      <div className="filter-date-group">
        <input
          type="date"
          value={filters.dateFrom}
          onChange={(e) => onFilterChange("dateFrom", e.target.value)}
          id="filter-date-from"
        />
        <span>to</span>
        <input
          type="date"
          value={filters.dateTo}
          onChange={(e) => onFilterChange("dateTo", e.target.value)}
          id="filter-date-to"
        />
      </div>
    </div>
  );
}

export default Filters;
