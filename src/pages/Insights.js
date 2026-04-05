import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Insights() {
  const { transactions } = useContext(AppContext);

  // 🟡 Filter expenses only
  const expenses = transactions.filter(t => t.type === "expense");

  // 🟡 Category-wise calculation
  const categoryMap = {};

  expenses.forEach(t => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  // 🟡 Find highest spending category
  let maxCategory = "";
  let maxAmount = 0;

  for (let cat in categoryMap) {
    if (categoryMap[cat] > maxAmount) {
      maxAmount = categoryMap[cat];
      maxCategory = cat;
    }
  }

  // 🟡 Income vs Expense
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = expenses.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div>
      <h2 className="mb-4">Insights</h2>

      <div className="card p-3 mb-3 shadow-sm">
        <h5>Highest Spending Category</h5>
        <p>
          {maxCategory
            ? `${maxCategory} (₹${maxAmount.toLocaleString()})`
            : "No data available"}
        </p>
      </div>

      <div className="card p-3 mb-3 shadow-sm">
        <h5>Income vs Expense</h5>
        <p>Income: ₹{income.toLocaleString()}</p>
        <p>Expense: ₹{expense.toLocaleString()}</p>
      </div>

      <div className="card p-3 shadow-sm rounded mb-3">
        <h5>Observation</h5>
        <p>
          {expense > income
            ? "You are spending more than you earn."
            : "Your finances are balanced."}
        </p>
      </div>
    </div>
  );
}

export default Insights;