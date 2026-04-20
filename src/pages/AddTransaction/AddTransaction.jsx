import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { useTransactions } from "../../hooks/useTransactions";
import "./AddTransaction.css";

// Expense categories list
const CATEGORIES = [
  "Food",
  "Travel",
  "Rent",
  "Shopping",
  "Entertainment",
  "Health",
  "Utilities",
  "Subscriptions",
];

// Yup validation schema
const schema = yup.object().shape({
  title: yup.string().required("Title is required"),
  amount: yup
    .number()
    .typeError("Amount must be a number")
    .positive("Amount must be positive")
    .required("Amount is required"),
  category: yup.string().required("Category is required"),
  date: yup.string().required("Date is required"),
  type: yup.string().oneOf(["income", "expense"]).required(),
  notes: yup.string(),
  recurring: yup.boolean(),
});

/**
 * Add/Edit Transaction Page.
 * Uses react-hook-form for form handling and yup for validation.
 * If URL has ?edit=<id>, it loads that transaction for editing.
 */
function AddTransaction() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("edit");

  const { transactions, addTransaction, updateTransaction } = useTransactions();

  // Find transaction to edit (if editing)
  const existingTransaction = editId
    ? transactions.find((t) => t.id === editId)
    : null;

  // Setup react-hook-form
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      amount: "",
      category: "Food",
      date: new Date().toISOString().split("T")[0],
      type: "expense",
      notes: "",
      recurring: false,
    },
  });

  // Watch the type field to style the toggle
  const currentType = watch("type");

  // If editing, populate the form with existing data
  useEffect(() => {
    if (existingTransaction) {
      reset({
        title: existingTransaction.title,
        amount: existingTransaction.amount,
        category: existingTransaction.category,
        date: existingTransaction.date,
        type: existingTransaction.type,
        notes: existingTransaction.notes || "",
        recurring: existingTransaction.recurring || false,
      });
    }
  }, [existingTransaction, reset]);

  // Form submission handler
  const onSubmit = (data) => {
    if (editId && existingTransaction) {
      // Update existing transaction
      updateTransaction(editId, data);
      toast.success("Transaction updated!");
    } else {
      // Add new transaction
      addTransaction(data);
      toast.success("Transaction added!");
    }
    navigate("/transactions");
  };

  return (
    <div className="add-transaction-page">
      <h1 className="page-title">
        {editId ? "Edit Transaction" : "Add Transaction"}
      </h1>

      <div className="glass-card add-transaction-form">
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Transaction Type Toggle */}
          <div className="form-group">
            <label className="form-label">Transaction Type</label>
            <div className="form-type-toggle">
              <button
                type="button"
                className={`form-type-btn ${currentType === "income" ? "active-income" : ""}`}
                onClick={() => setValue("type", "income")}
              >
                Income
              </button>
              <button
                type="button"
                className={`form-type-btn ${currentType === "expense" ? "active-expense" : ""}`}
                onClick={() => setValue("type", "expense")}
              >
                Expense
              </button>
            </div>
          </div>

          {/* Title & Amount Row */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="title">Title</label>
              <input
                className="form-input"
                id="title"
                placeholder="e.g. Grocery Shopping"
                {...register("title")}
              />
              {errors.title && <span className="form-error">{errors.title.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="amount">Amount (₹)</label>
              <input
                className="form-input"
                id="amount"
                type="number"
                placeholder="e.g. 3200"
                {...register("amount")}
              />
              {errors.amount && <span className="form-error">{errors.amount.message}</span>}
            </div>
          </div>

          {/* Category & Date Row */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="category">Category</label>
              <select className="form-select" id="category" {...register("category")}>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <span className="form-error">{errors.category.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="date">Date</label>
              <input
                className="form-input"
                id="date"
                type="date"
                {...register("date")}
              />
              {errors.date && <span className="form-error">{errors.date.message}</span>}
            </div>
          </div>

          {/* Notes */}
          <div className="form-group">
            <label className="form-label" htmlFor="notes">Notes (optional)</label>
            <textarea
              className="form-textarea"
              id="notes"
              placeholder="Add any notes..."
              {...register("notes")}
            />
          </div>

          {/* Recurring Checkbox */}
          <div className="form-checkbox">
            <input type="checkbox" id="recurring" {...register("recurring")} />
            <label htmlFor="recurring">This is a recurring transaction</label>
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate("/transactions")}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" id="submit-transaction">
              {editId ? "Update" : "Add"} Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddTransaction;
