import { useState } from "react";
import { NavLink } from "react-router-dom";
import { MdDashboard, MdReceipt, MdAddCircle, MdAccountBalanceWallet, MdAnalytics } from "react-icons/md";
import { HiMenu, HiX } from "react-icons/hi";
import { TbChartPie } from "react-icons/tb";
import "./Sidebar.css";

/**
 * Sidebar navigation component.
 * Shows navigation links and collapses into a hamburger menu on mobile.
 */
function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  // Navigation items array - easy to add/remove routes
  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: <MdDashboard /> },
    { path: "/transactions", label: "Transactions", icon: <MdReceipt /> },
    { path: "/transactions/new", label: "Add Transaction", icon: <MdAddCircle /> },
    { path: "/budget", label: "Budget", icon: <MdAccountBalanceWallet /> },
    { path: "/analytics", label: "Analytics", icon: <MdAnalytics /> },
  ];

  return (
    <>
      {/* Hamburger button - only shown on mobile */}
      <button
        className="sidebar-toggle"
        onClick={() => setIsOpen(!isOpen)}
        id="sidebar-toggle"
      >
        {isOpen ? <HiX /> : <HiMenu />}
      </button>

      {/* Overlay behind sidebar on mobile */}
      <div
        className={`sidebar-overlay ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <TbChartPie className="sidebar-logo-icon" />
          <h2>FinTrack</h2>
        </div>

        {/* Navigation Links */}
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
              onClick={() => setIsOpen(false)}
              end
            >
              <span className="sidebar-link-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
