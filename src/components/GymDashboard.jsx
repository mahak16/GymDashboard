import React, { useEffect, useState } from "react";
import Chart from "chart.js/auto";

const Dashboard = () => {
  const adminName = "John Doe";
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const [clients, setClients] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "https://docs.google.com/spreadsheets/d/e/2PACX-1vR7slb8jJpLVI1G2VAu0K-s83C1Ma-h8N_fquXk_qk609VNm8IcBBSri16-2Q4O9obiDEv7diuDYm25/pub?output=csv"
        );
        const text = await res.text();
        const rows = text.split("\n").map((r) => r.split(","));

        const headers = rows[0].map((header) => header.trim());
        const data = rows.slice(1).map((row) =>
          Object.fromEntries(
            row.map((val, i) => [headers[i], val ? val.trim() : ""])
          )
        );

        setClients(data);
      } catch (err) {
        console.error("Error fetching sheet:", err);
      }
    };
    fetchData();
  }, []);

  // ---- Calculations ----
  const totalClients = clients.length;
  const maleClients = clients.filter((c) => c.Gender === "Male").length;
  const femaleClients = clients.filter((c) => c.Gender === "Female").length;

  const yearly = clients.filter((c) => c.Plan === "Yearly").length;
  const halfYearly = clients.filter((c) => c.Plan === "Half-Yearly").length;
  const quarterly = clients.filter((c) => c.Plan === "Quarterly").length;

  const increasePercent = 12; // dummy value

  const yearlyPercent =
    totalClients > 0 ? ((yearly / totalClients) * 100).toFixed(1) : 0;
  const halfYearlyPercent =
    totalClients > 0 ? ((halfYearly / totalClients) * 100).toFixed(1) : 0;
  const quarterlyPercent =
    totalClients > 0 ? ((quarterly / totalClients) * 100).toFixed(1) : 0;


  const monthlyData = {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    weightLoss: [20, 22, 25, 23, 27, 26],
    muscleGain: [15, 17, 18, 20, 19, 21],
    maintain: [10, 9, 11, 10, 12, 11]
  };

  // Effect to render the line chart
  useEffect(() => {
    const ctx = document.getElementById('fitnessProgressChart');
    if (ctx) {
      // Destroy existing chart instance to prevent duplicates
      const existingChart = Chart.getChart(ctx);
      if (existingChart) {
        existingChart.destroy();
      }

      new Chart(ctx, {
        type: 'line',
        data: {
          labels: monthlyData.months,
          datasets: [
            {
              label: 'Weight Loss',
              data: monthlyData.weightLoss,
              borderColor: 'rgb(59, 130, 246)', // Blue
              backgroundColor: 'rgba(59, 130, 246, 0.2)',
              tension: 0.3,
              fill: true
            },
            {
              label: 'Muscle Gain',
              data: monthlyData.muscleGain,
              borderColor: 'rgb(16, 185, 129)', // Green
              backgroundColor: 'rgba(16, 185, 129, 0.2)',
              tension: 0.3,
              fill: true
            },
            {
              label: 'Maintain',
              data: monthlyData.maintain,
              borderColor: 'rgb(251, 191, 36)', // Yellow
              backgroundColor: 'rgba(251, 191, 36, 0.2)',
              tension: 0.3,
              fill: true
            },
          ]
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                stepSize: 1
              }
            }
          }
        }
      });
    }
  }, [monthlyData]);

  return (
    <div className="p-8 bg-white dark:bg-gray-900 min-h-screen   text-center text-gray-800 dark:text-gray-200">
      {/* Greeting */}
      <h1 className="text-4xl font-bold mb-1 ">
        Welcome back, {adminName} 👋
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-6">{today}</p>

      {/* Outer Div */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl shadow p-6 w-full mt-10">
        <div className="flex justify-between items-start">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-3xl font-semibold mb-15 mt-2 text-gray-600">Total Clients</h2>
              <div className="flex items-center">
                <p className="text-6xl font-bold">{totalClients}</p>
                <span className="text-green-600 bg-green-100 dark:bg-green-900 px-2 py-1 rounded-full flex text-sm font-medium ml-2">
                  ↑ {increasePercent}%
                </span>
                <span className="text-gray-400 dark:text-gray-500 px-2">
                  vs last month
                </span>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex border md:mt-15 border-gray-300 dark:border-gray-600 rounded-2xl overflow-hidden relative">
            <div className="flex-1 text-center p-4">
              <p className="text-gray-500 dark:text-gray-400 font-normal text-sm text-left">
                Males
              </p>
              <div className="flex items-baseline justify-center mt-1">
                <p className="text-2xl font-bold text-left md:pr-15">{maleClients}</p>
                <div className="bg-green-100 dark:bg-green-900 rounded-full px-2 py-1 ml-2">
                  <p className="text-green-600 font-medium text-sm">
                    {totalClients > 0
                      ? ((maleClients / totalClients) * 100).toFixed(0) + "%"
                      : "0%"}
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute left-1/2 top-0 h-full w-px bg-gray-300 dark:bg-gray-600 transform -translate-x-1/2"></div>

            <div className="flex-1 text-center p-4">
              <p className="text-gray-500 dark:text-gray-400 font-normal text-sm text-left">
                Females
              </p>
              <div className="flex items-baseline justify-center mt-1">
                <p className="text-2xl font-bold text-left md:pr-15">{femaleClients}</p>
                <div className="bg-pink-100 dark:bg-pink-900 rounded-full px-2 py-1 ml-2">
                  <p className="text-pink-600 font-medium text-sm">
                    {totalClients > 0
                      ? ((femaleClients / totalClients) * 100).toFixed(0) + "%"
                      : "0%"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- Plans Section --- */}
        <div className="flex border border-gray-300 dark:border-gray-600 rounded-2xl overflow-hidden relative mt-8">
          {/* Yearly Plan */}
          <div className="flex-1 text-left p-4">
            <p className="text-3xl font-bold">{yearly}</p>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 mb-20">
              Yearly Plan
            </p>
            <p className="text-gray-700 dark:text-gray-300 font-semibold text-xs mt-3">
              {yearlyPercent}%
            </p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
              <div
                className="bg-blue-700 h-2 rounded-full"
                style={{
                  width: `${(yearly / totalClients) * 100 || 0}%`,
                }}
              ></div>
            </div>
          </div>

          {/* Dotted Divider 1 */}
          <div className="absolute left-1/3 top-6 bottom-6 w-px border-l border-dashed border-gray-400 dark:border-gray-600 transform -translate-x-1/2"></div>

          {/* Half-Yearly Plan */}
          <div className="flex-1 text-left p-4">
            <p className="text-3xl font-bold">{halfYearly}</p>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 mb-20">
              Half-Yearly Plan
            </p>
            <p className="text-gray-700 dark:text-gray-300 font-semibold text-xs mt-3">
              {halfYearlyPercent}%
            </p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
              <div
                className="bg-blue-500 h-2 rounded-full"
                style={{
                  width: `${(halfYearly / totalClients) * 100 || 0}%`,
                }}
              ></div>
            </div>
          </div>

          {/* Dotted Divider 2 */}
          <div className="absolute left-2/3 top-6 bottom-6 w-px border-l border-dashed border-gray-400 dark:border-gray-600 transform -translate-x-1/2"></div>

          {/* Quarterly Plan */}
          <div className="flex-1 text-left p-4">
            <p className="text-3xl font-bold">{quarterly}</p>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 mb-20">
              Quarterly Plan
            </p>
            <p className="text-gray-700 dark:text-gray-300 font-semibold text-xs mt-3">
              {quarterlyPercent}%
            </p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
              <div
                className="bg-blue-300 h-2 rounded-full"
                style={{
                  width: `${(quarterly / totalClients) * 100 || 0}%`,
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-50 dark:bg-gray-200 rounded-2xl shadow p-6 mt-8 w-full ">
        <h2 className="text-lg font-semibold mb-4 dark:text-black">Client Fitness Progress (Mock Data)</h2>
        <canvas id="fitnessProgressChart"></canvas>
      </div>
    </div>
  );
};

export default Dashboard;
