import { useState } from "react";
import { useSnackbar } from "notistack";

export default function IncomeForm({ onAddIncome, onClose }) {
  const [amount, setAmount] = useState("");
  const { enqueueSnackbar } = useSnackbar();

  function handleSubmit(e) {
    e.preventDefault();

    const income = Number(amount);

    if (!Number.isFinite(income) || income <= 0) {
      enqueueSnackbar("Please enter a valid amount", {
        variant: "error",
      });
      return;
    }

    onAddIncome(income);
    setAmount("");
  }

  return (
    <div>
      <h2>Add Balance</h2>

      <form className="income-form" onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Income Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0.01"
          step="0.01"
          required
        />

        <button type="submit" className="submit-btn">
          Add Balance
        </button>

        <button
          type="button"
          className="cancel-btn"
          onClick={onClose}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}