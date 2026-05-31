import "./App.css";
import { useState, useEffect } from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);
function App() {
  const [data, setData] = useState(null);
const [selectedApp, setSelectedApp] = useState("COM");
const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const file =
      selectedApp === "COM"
        ? "/data2.json"
        : "/data.json";

    fetch(file)
      .then((res) => res.json())
      .then((json) => setData(json));
  }, [selectedApp]);

  if (!data) {
    return <h1>Loading...</h1>;
  }

  if (!data) {
  return <h1>Loading...</h1>;
}

const recommendations =
  data.recommendations ||
  data.reADSmendations ||
  data.reDYDmendations ||
  [];

const filteredRecommendations =
  recommendations.filter((item) =>
    item.resource
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const resourceNames = Object.keys(data.metrics);

const cpuValues = resourceNames.map(
  (name) => data.metrics[name].cpu_avg || 0
);

const memoryValues = resourceNames.map(
  (name) => data.metrics[name].mem_avg || 0
);

const cpuChartData = {
  labels: resourceNames,
  datasets: [
    {
      label: "CPU Usage %",
      data: cpuValues,
      backgroundColor: "#5b5ff0",
    },
  ],
};

const memoryChartData = {
  labels: resourceNames,
  datasets: [
    {
      label: "Memory Usage %",
      data: memoryValues,
      backgroundColor: "#7c3aed",
    },
  ],
};

  return (
    <div className="container">
      <h1 className="main-title">
        Azure Resource Dashboard
      </h1>

      <div className="top-controls">
        <label>Select Application</label>

        <select
          value={selectedApp}
          onChange={(e) => setSelectedApp(e.target.value)}
        >
          <option value="COM">
            COM Application
          </option>

          <option value="DYD">
            DYD Application
          </option>
        </select>
      </div>
<div className="status-legend">

  <div className="legend low">
    🔴 Low Usage (&lt;15%)
  </div>

  <div className="legend medium">
    🟡 Medium (15–30%)
  </div>

  <div className="legend high">
    🟢 High (&gt;30%)
  </div>

</div>
    
{/* SUMMARY CARDS */}

<div id="summary">

  <div className="card">

    <div className="card-icon blue">
      <i className="fas fa-server"></i>
    </div>

    <div>
      <h3>Total Resources</h3>
      <p>
        {
          Object.keys(data.metrics).filter(
            key => key !== "zeroTrafficSites"
          ).length
        }
      </p>
    </div>

  </div>

  <div className="card">

    <div className="card-icon purple">
      <i className="fas fa-chart-column"></i>
    </div>

    <div>
      <h3>Underutilized</h3>
      <p>
        {
          data.summary.totalReADSmendations ||
          data.summary.totalReDYDmendations
        }
      </p>
    </div>

  </div>

  <div className="card">

    <div className="card-icon green">
      <i className="fas fa-dollar-sign"></i>
    </div>

    <div>
      <h3>Monthly Savings</h3>
      <p>${data.summary.monthlySavings}</p>
    </div>

  </div>

  <div className="card">

    <div className="card-icon orange">
      <i className="fas fa-coins"></i>
    </div>

    <div>
      <h3>Annual Savings</h3>
      <p>${data.summary.annualSavings}</p>
    </div>

  </div>

</div>
      {/* RECOMMENDATIONS TABLE */}

<div className="search-box">
  <i className="fas fa-search"></i>
<input
  type="text"
  placeholder="Search resources..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

</div>
      <h2>Recommendations</h2>

      <table>
        <thead>
          <tr>
            <th>Resource</th>
            <th>Action</th>
            <th>Monthly Savings ($)</th>
          </tr>
        </thead>

        <tbody>
          {filteredRecommendations.map((item, index) => (
            <tr key={index}>
              <td>{item.resource}</td>
              <td>{item.action}</td>
              <td>{item.savings_monthly}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Resource Metrics</h2>

<table>

  <thead>
    <tr>
      <th>Resource Name</th>
      <th>CPU Avg (%)</th>
      <th>Memory Avg (%)</th>
      <th>Status</th>
    </tr>
  </thead>

  <tbody>

    {Object.entries(data.metrics)
  .filter(([name]) =>
    name.toLowerCase().includes(
      searchTerm.toLowerCase()
    )
  )
  .map(
      ([name, metric], index) => {
let cpu = metric.cpu_avg || 0;
let status = "";

if (cpu < 15) {
  status = "Underutilized";
}
else if (cpu < 30) {
  status = "Moderate";
}
else {
  status = "Healthy";
}
        return (
          <tr key={index}>

            <td>{name}</td>

            <td
  className={
    metric.cpu_avg < 15
      ? "low-cell"
      : metric.cpu_avg < 30
      ? "medium-cell"
      : "high-cell"
  }
>
  {metric.cpu_avg ?? "-"}
</td>

            <td
  className={
    metric.mem_avg == null
      ? ""
      : metric.mem_avg < 15
      ? "low-cell"
      : metric.mem_avg < 30
      ? "medium-cell"
      : "high-cell"
  }
>
  {metric.mem_avg ?? "-"}
</td>

            <td>
  <span
    className={
      status === "Healthy"
        ? "badge-high"
        : status === "Moderate"
        ? "badge-medium"
        : "badge-low"
    }
  >
    {status}
  </span>
</td>

          </tr>
        );
      }
    )}

  </tbody>

</table>

<div className="charts-row">

  <div className="chart-card">
    <h2>CPU Usage Chart</h2>
    <Bar data={cpuChartData} />
  </div>

  <div className="chart-card">
    <h2>Memory Usage Chart</h2>
    <Bar data={memoryChartData} />
  </div>

</div>
    </div>
  );
}

export default App;