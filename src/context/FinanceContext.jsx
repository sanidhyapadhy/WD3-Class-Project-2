import { createContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

// Create the context
export const FinanceContext = createContext();

// Sample seed data so the app has content on first load
const SEED_TRANSACTIONS = [
  { id: uuidv4(), title: "Monthly Salary", amount: 55000, category: "Food", type: "income", date: "2026-03-01", notes: "March salary", recurring: true },
  { id: uuidv4(), title: "Grocery Shopping", amount: 3200, category: "Food", type: "expense", date: "2026-03-02", notes: "Weekly groceries from BigBasket", recurring: false },
  { id: uuidv4(), title: "Netflix Subscription", amount: 649, category: "Subscriptions", type: "expense", date: "2026-03-03", notes: "Monthly plan", recurring: true },
  { id: uuidv4(), title: "Uber Rides", amount: 1800, category: "Travel", type: "expense", date: "2026-03-04", notes: "Office commute rides", recurring: false },
  { id: uuidv4(), title: "Electricity Bill", amount: 2400, category: "Utilities", type: "expense", date: "2026-03-05", notes: "March electricity", recurring: true },
  { id: uuidv4(), title: "Freelance Project", amount: 15000, category: "Food", type: "income", date: "2026-03-06", notes: "Web design project", recurring: false },
  { id: uuidv4(), title: "Movie Night", amount: 800, category: "Entertainment", type: "expense", date: "2026-03-07", notes: "PVR tickets + popcorn", recurring: false },
  { id: uuidv4(), title: "Gym Membership", amount: 2000, category: "Health", type: "expense", date: "2026-03-08", notes: "Monthly gym fee", recurring: true },
  { id: uuidv4(), title: "New Shoes", amount: 3500, category: "Shopping", type: "expense", date: "2026-03-10", notes: "Nike running shoes", recurring: false },
  { id: uuidv4(), title: "House Rent", amount: 12000, category: "Rent", type: "expense", date: "2026-03-01", notes: "Monthly rent", recurring: true },
  { id: uuidv4(), title: "Dinner Out", amount: 1500, category: "Food", type: "expense", date: "2026-03-12", notes: "Restaurant with friends", recurring: false },
  { id: uuidv4(), title: "Spotify", amount: 119, category: "Subscriptions", type: "expense", date: "2026-03-03", notes: "Music streaming", recurring: true },
  { id: uuidv4(), title: "Medicine", amount: 450, category: "Health", type: "expense", date: "2026-03-14", notes: "Monthly vitamins", recurring: false },
  { id: uuidv4(), title: "Bus Pass", amount: 1200, category: "Travel", type: "expense", date: "2026-03-01", notes: "Monthly bus pass", recurring: true },
  { id: uuidv4(), title: "Online Course", amount: 4999, category: "Shopping", type: "expense", date: "2026-03-15", notes: "Udemy React course", recurring: false },
];

const DEFAULT_BUDGET = 50000;

// Provider component that wraps the entire app
export function FinanceProvider({ children }) {
  // --- State: Transactions ---
  // Load from localStorage on first render, or use seed data
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : SEED_TRANSACTIONS;
  });

  // --- State: Monthly Budget ---
  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem("budget");
    return saved ? JSON.parse(saved) : DEFAULT_BUDGET;
  });

  // --- Save to localStorage whenever transactions change ---
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // --- Save to localStorage whenever budget changes ---
  useEffect(() => {
    localStorage.setItem("budget", JSON.stringify(budget));
  }, [budget]);

  // --- CRUD Operations ---

  // Add a new transaction
  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: uuidv4(),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  // Delete a transaction by id
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // Update an existing transaction
  const updateTransaction = (id, updatedData) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedData } : t))
    );
  };

  // The value we pass to every component that consumes this context
  const value = {
    transactions,
    budget,
    setBudget,
    addTransaction,
    deleteTransaction,
    updateTransaction,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
}
