import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

function LineChart({ transactions }) {
  const dates = transactions.map(t => t.date);
  const amounts = transactions.map(t => t.amount);

  const data = {
    labels: dates,
    datasets: [
      {
        label: "Transaction Amount",
        data: amounts,
        borderColor: "blue",
        fill: false
      }
    ]
  };

  return <Line data={data} />;
}

export default LineChart;