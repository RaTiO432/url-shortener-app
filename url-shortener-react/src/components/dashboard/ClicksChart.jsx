import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { FiBarChart2 } from "react-icons/fi";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const ClicksChart = ({ graphData = [] }) => {
  if (!graphData || graphData.length === 0) {
    return (
      <div className="h-56 flex flex-col items-center justify-center text-center border border-dashed border-borderSubtle rounded-lg bg-canvas px-4">
        <span className="w-10 h-10 rounded-full bg-surface border border-borderSubtle flex items-center justify-center text-inkMuted mb-3">
          <FiBarChart2 className="text-lg" />
        </span>
        <p className="text-sm font-medium text-ink">No clicks in this date range</p>
        <p className="text-xs text-inkMuted mt-1 max-w-sm">
          Share your short links or widen the date range to see daily click activity.
        </p>
      </div>
    );
  }

  const data = {
    labels: graphData.map((item) => item.clickDate),
    datasets: [
      {
        label: "Clicks",
        data: graphData.map((item) => item.count),
        backgroundColor: "#4F46E5",
        hoverBackgroundColor: "#4338CA",
        borderRadius: 6,
        maxBarThickness: 36,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#0F172A",
        padding: 10,
        cornerRadius: 8,
        displayColors: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: "#F1F5F9",
        },
        border: {
          display: false,
        },
        ticks: {
          color: "#64748B",
          font: {
            size: 11,
          },
          callback: (value) => (Number.isInteger(value) ? value : ""),
        },
      },
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          color: "#64748B",
          font: {
            size: 11,
          },
        },
      },
    },
  };

  return (
    <div className="h-56 w-full">
      <Bar data={data} options={options} />
    </div>
  );
};

export default ClicksChart;
