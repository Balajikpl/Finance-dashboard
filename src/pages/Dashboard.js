import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import SummaryCards from "../components/SummaryCards";
import LineChart from "../components/Charts/LineChart";
import PieChart from "../components/Charts/PieChart";

function Dashboard() {
  const { transactions } = useContext(AppContext);

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>

      <SummaryCards />

      <div className="row mt-4">
        <div className="col-md-6">
          <LineChart transactions={transactions} />
        </div>

        <div className="col-md-6">
          <PieChart transactions={transactions} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;