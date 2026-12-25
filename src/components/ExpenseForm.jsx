import { useState } from "react";
import { useSnackbar } from "notistack";

export default function ExpenseForm({
  expense,
  onSave,
  onClose,
}) {
  const { enqueueSnackbar } = useSnackbar();

  const [title, setTitle] = useState(expense?.title || "");
  const [price, setPrice] = useState(expense?.price ?? "");
  const [category, setCategory] = useState(
    expense?.category || ""
  );
  const [date, setDate] = useState(expense?.date || "");

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !title.trim() ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0 ||
      !category ||
      !date
    ) {
      enqueueSnackbar("Please fill all fields correctly", {
        variant: "error",
      });
      return;
    }

    const expenseData = {
      title: title.trim(),
      price: Number(price),
      category,
      date,
    };

    const isSaved = onSave(expenseData);

    if (isSaved) {
      setTitle("");
      setPrice("");
      setCategory("");
      setDate("");
    }
  }

  return (
    <div>
      <h2>{expense ? "Edit Expense" : "Add Expenses"}</h2>

      <form className="expense-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          min="0.01"
          step="0.01"
          required
        />

        <select
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Travel">Travel</option>
        </select>

        <input
          type="date"
          name="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button type="submit" className="submit-btn">
          {expense ? "Save Changes" : "Add Expense"}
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