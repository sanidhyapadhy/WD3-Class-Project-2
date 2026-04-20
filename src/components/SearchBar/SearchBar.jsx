import { FiSearch } from "react-icons/fi";
import "./SearchBar.css";

/**
 * Search bar component with an icon.
 * The parent component handles the actual filtering logic.
 *
 * Props:
 * - value: current search query
 * - onChange: callback when input changes
 */
function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <FiSearch className="search-bar-icon" />
      <input
        type="text"
        placeholder="Search by title or notes..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        id="search-input"
      />
    </div>
  );
}

export default SearchBar;
