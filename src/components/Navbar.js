import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Link } from "react-router-dom";

function Navbar() {
  const { role, setRole } = useContext(AppContext);

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <h4 className="text-white">Finance Dashboard</h4>

      <div>
        <Link to="/" className="btn btn-outline-light mx-2">Dashboard</Link>
        <Link to="/transactions" className="btn btn-outline-light mx-2">Transactions</Link>
        <Link to="/insights" className="btn btn-outline-light mx-3">Insights</Link>

        {/* 🔐 Role Switch */}
        <select
          className="form-select d-inline w-auto"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    </nav>
  );
}

export default Navbar;