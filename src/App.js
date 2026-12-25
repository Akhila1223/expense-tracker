import { useEffect, useState } from "react";
import Modal from "react-modal";
import { SnackbarProvider, useSnackbar } from "notistack";

import IncomeForm from "./components/IncomeForm";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseSummary from "./components/ExpenseSummary";
import ExpenseTrends from "./components/ExpenseTrends";

import "./App.css";

Modal.setAppElement("#root");

function ExpenseTracker() {
  const { enqueueSnackbar } = useSnackbar();

  const [balance, setBalance] = useState(() => {
    const savedBalance = localStorage.getItem("walletBalance");
    return savedBalance !== null ? Number(savedBalance) : 5000;
  });

  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  const [showIncomeModal, setShowIncomeModal] = useState(false);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.price),
    0
  );

  useEffect(() => {
    localStorage.setItem("walletBalance", String(balance));
  }, [balance]);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  function addIncome(amount) {
    setBalance((prev) => prev + amount);
    setShowIncomeModal(false);
  }

  function saveExpense(expense) {
    const oldPrice = editingExpense
      ? Number(editingExpense.price)
      : 0;

    const availableBalance = balance + oldPrice;

    if (expense.price > availableBalance) {
      enqueueSnackbar("Insufficient wallet balance!", {
        variant: "error",
      });
      return false;
    }

    if (editingExpense) {
      setExpenses((prev) =>
        prev.map((item) =>
          item.id === editingExpense.id
            ? { ...expense, id: item.id }
            : item
        )
      );
    } else {
      const newExpense = {
        ...expense,
        id: Date.now(),
      };

      setExpenses((prev) => [...prev, newExpense]);
    }

    setBalance(
      (prev) => prev + oldPrice - expense.price
    );

    closeExpenseModal();
    return true;
  }

  function deleteExpense(expense) {
    setExpenses((prev) =>
      prev.filter((item) => item.id !== expense.id)
    );

    setBalance((prev) => prev + Number(expense.price));
  }

  function editExpense(expense) {
    setEditingExpense(expense);
    setShowExpenseModal(true);
  }

  function openExpenseModal() {
    setEditingExpense(null);
    setShowExpenseModal(true);
  }

  function closeExpenseModal() {
    setEditingExpense(null);
    setShowExpenseModal(false);
  }

  return (
    <div className="expense-tracker">
      <h1>Expense Tracker</h1>

      <div className="overview">
        <div className="summary-card">
          <h2>
            Wallet Balance:{" "}
            <span className="balance">
              ₹{balance.toFixed(2)}
            </span>
          </h2>

          <button
            type="button"
            className="income-btn"
            onClick={() => setShowIncomeModal(true)}
          >
            + Add Income
          </button>
        </div>

        <div className="summary-card">
          <h2>
            Expenses:{" "}
            <span className="expense-amount">
              ₹{totalExpenses.toFixed(2)}
            </span>
          </h2>

          <button
            type="button"
            className="expense-btn"
            onClick={openExpenseModal}
          >
            + Add Expense
          </button>
        </div>

        <ExpenseSummary expenses={expenses} />
      </div>

      <div className="expense-details">
        <section className="transactions-section">
          <h2>Recent Transactions</h2>

          <ExpenseList
            expenses={expenses}
            onEdit={editExpense}
            onDelete={deleteExpense}
          />
        </section>

        <section className="trends-section">
          <h2>Top Expenses</h2>

          <ExpenseTrends expenses={expenses} />
        </section>
      </div>

      <Modal
        isOpen={showIncomeModal}
        onRequestClose={() => setShowIncomeModal(false)}
        className="modal"
        overlayClassName="modal-overlay"
        contentLabel="Add Balance"
      >
        <IncomeForm
          onAddIncome={addIncome}
          onClose={() => setShowIncomeModal(false)}
        />
      </Modal>

      <Modal
        isOpen={showExpenseModal}
        onRequestClose={closeExpenseModal}
        className="modal"
        overlayClassName="modal-overlay"
        contentLabel="Expense Form"
      >
        <ExpenseForm
          expense={editingExpense}
          onSave={saveExpense}
          onClose={closeExpenseModal}
        />
      </Modal>
    </div>
  );
}

export default function App() {
  return (
    <SnackbarProvider maxSnack={3}>
      <ExpenseTracker />
    </SnackbarProvider>
  );
}