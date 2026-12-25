import { useState } from "react";
import { IoFastFoodOutline } from "react-icons/io5";
import { MdOutlineModeEdit } from "react-icons/md";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { BsSuitcase2 } from "react-icons/bs";
import { PiGift } from "react-icons/pi";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function ExpenseList({
  expenses,
  onEdit,
  onDelete,
}) {
  const [page, setPage] = useState(1);
  const itemsPerPage = 3;

  const totalPages = Math.max(
    1,
    Math.ceil(expenses.length / itemsPerPage)
  );

  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const visibleExpenses = expenses.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  function getCategoryIcon(category) {
    switch (category) {
      case "Food":
        return <IoFastFoodOutline />;

      case "Travel":
        return <BsSuitcase2 />;

      case "Entertainment":
        return <PiGift />;

      default:
        return null;
    }
  }

  function formatDate(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-US",
      {
        month: "long",
        day: "numeric",
        year: "numeric",
      }
    );
  }

  return (
    <div className="expense-list">
      {expenses.length === 0 ? (
        <p className="empty-message">No transactions yet!</p>
      ) : (
        <>
          {visibleExpenses.map((expense) => (
            <div className="transaction" key={expense.id}>
              <div className="category-icon">
                {getCategoryIcon(expense.category)}
              </div>

              <div className="transaction-info">
                <p>{expense.title}</p>
                <span>{formatDate(expense.date)}</span>
              </div>

              <span className="transaction-price">
                ₹{expense.price}
              </span>

              <button
                type="button"
                className="delete-btn"
                aria-label="Delete expense"
                onClick={() => onDelete(expense)}
              >
                <IoMdCloseCircleOutline />
              </button>

              <button
                type="button"
                className="edit-btn"
                aria-label="Edit expense"
                onClick={() => onEdit(expense)}
              >
                <MdOutlineModeEdit />
              </button>
            </div>
          ))}

          <div className="pagination">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
            >
              <FaArrowLeft />
            </button>

            <span>{currentPage}</span>

            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
            >
              <FaArrowRight />
            </button>
          </div>
        </>
      )}
    </div>
  );
}