import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import TransactionTable from "../components/TransactionTable";

function Transactions() {
  const {
    search,
    setSearch,
    role,
    setTransactions
  } = useContext(AppContext);

  // ➕ Add transaction function
  const handleAdd = () => {
    const newTransaction = {
      id: Date.now(),
      date: "2026-04-10",
      amount: 1000,
      category: "Misc",
      type: "expense"
    };

    setTransactions(prev => [...prev, newTransaction]);
  };

  return (
    <div>
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Transactions</h2>

        {role === "admin" ? (
          <button onClick={handleAdd} className="btn btn-primary">
            Add Transaction
          </button>
        ) : (
          <span className="text-muted small">Viewer mode</span>
        )}
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by category (e.g., Food, Salary)..."
        className="form-control mb-3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <TransactionTable />
    </div>
  );
}

export default Transactions;