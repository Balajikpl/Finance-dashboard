import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function SummaryCards() {
  const { transactions } = useContext(AppContext);

  // calculate totals
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="row g-3">
      
      <div className="col-md-4">
        <div className="card p-3 shadow-sm rounded mb-3">
          <h6>Total Balance</h6>
          <h4>₹{balance.toLocaleString()}</h4>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card p-3 shadow-sm rounded mb-3">
          <h6>Income</h6>
          <h4 className="text-success">₹{income.toLocaleString()}</h4>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card p-3 shadow-sm rounded mb-3">
          <h6>Expenses</h6>
          <h4 className="text-danger">₹{expense.toLocaleString()}</h4>
        </div>
      </div>

    </div>
  );
}

export default SummaryCards;