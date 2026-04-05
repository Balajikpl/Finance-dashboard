import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

function TransactionTable() {
  const { transactions, search } = useContext(AppContext);
  const [sortType, setSortType] = useState("");

  // 🔍 Search filter
  let filteredData = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  // 🔃 Sorting
  if (sortType === "amount") {
    filteredData = [...filteredData].sort((a, b) => b.amount - a.amount);
  }

  if (sortType === "date") {
    filteredData = [...filteredData].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );
  }

  return (
    <div className="mt-3">

      {/* Sorting */}
      <div className="mb-2">
        <select
          className="form-select w-25"
          onChange={(e) => setSortType(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="amount">Amount</option>
          <option value="date">Date</option>
        </select>
      </div>

      {/* Table */}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center">
                No transactions found
              </td>
            </tr>
          ) : (
            filteredData.map(t => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>₹{t.amount.toLocaleString()}</td>
                <td>{t.category}</td>
                <td>
                  <span
                    className={
                      t.type === "income"
                        ? "text-success"
                        : "text-danger"
                    }
                  >
                    {t.type}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>

      </table>
    </div>
  );
}

export default TransactionTable;