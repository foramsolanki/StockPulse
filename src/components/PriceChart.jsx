import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Chart } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);

const periods = ["1D", "1W", "1M", "1Y"];

const formatChartData = (data) => {
  if (!data?.c || !data?.t) return null;

  const labels = data.t.map((timestamp) => {
    const date = new Date(timestamp * 1000);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  });

  const closePrices = data.c;
  const openPrices = data.o || [];
  const lineColor = closePrices[closePrices.length - 1] >= (openPrices[0] ?? closePrices[0]) ? "#22c55e" : "#f43f5e";

  return {
    labels,
    datasets: [
      {
        type: "line",
        label: "Close Price",
        data: closePrices,
        borderColor: lineColor,
        backgroundColor: "rgba(34, 197, 94, 0.2)",
        tension: 0.25,
        pointRadius: 2,
        yAxisID: "y",
      },
      {
        type: "bar",
        label: "Volume",
        data: data.v,
        backgroundColor: "rgba(56, 189, 248, 0.3)",
        yAxisID: "y1",
      },
    ],
  };
};

const PriceChart = ({ symbol, data, period, onPeriodChange }) => {
  if (!data || data.error) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 text-center text-slate-400">
        {data?.message || "Chart data not available for this symbol"}
      </div>
    );
  }

  const chartData = formatChartData(data);
  if (!chartData) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 text-center text-slate-400">
        Chart data not available for this symbol
      </div>
    );
  }

  const options = {
    responsive: true,
    interaction: { mode: "index", intersect: false },
    stacked: false,
    plugins: {
      legend: { labels: { color: "#cbd5e1" } },
      tooltip: {
        callbacks: {
          label: (context) => {
            if (context.dataset.type === "bar") {
              return `Volume: ${context.formattedValue}`;
            }
            return `Price: $${context.formattedValue}`;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#94a3b8" },
        grid: { color: "rgba(148, 163, 184, 0.08)" },
      },
      y: {
        type: "linear",
        position: "left",
        ticks: { color: "#94a3b8" },
        grid: { color: "rgba(148, 163, 184, 0.08)" },
      },
      y1: {
        type: "linear",
        position: "right",
        grid: { display: false },
        ticks: { color: "#94a3b8" },
      },
    },
  };

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-100">Price chart</h2>
          <p className="text-sm text-slate-500">Historical price and volume for {symbol}</p>
        </div>
        <div className="flex gap-2">
          {periods.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onPeriodChange(option)}
              className={`rounded-full px-4 py-2 text-sm transition ${period === option ? "bg-cyan-500 text-slate-950" : "bg-slate-800 text-slate-400 hover:bg-slate-700"}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-[320px]">
        <Chart type="bar" data={chartData} options={options} />
      </div>
    </div>
  );
};

export default PriceChart;
