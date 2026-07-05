import { useState } from "react";
import UploadSection from "../components/UploadSection";
import ChartSection from "../components/ChartSection";
import AIInsights from "../components/AIInsights";

export default function Dashboard() {
  const [summary, setSummary] = useState({
    total_electricity: 245,
    total_water: 12400,
    total_waste: 28,
    buildings: 3,
    sustainability_score: 90,
  });

  const [chartData, setChartData] = useState([]);

  const [aiInsights, setAiInsights] = useState("");

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-green-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-8 py-6">

          <h1 className="text-4xl font-bold">
            🌱 EcoPulse
          </h1>

          <p className="text-green-100 mt-2">
            AI-Powered Community Sustainability Intelligence Platform
          </p>

        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <UploadSection
          setSummary={setSummary}
          setChartData={setChartData}
          setAiInsights={setAiInsights}
        />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-gray-500 text-sm uppercase">
              Electricity
            </h2>

            <p className="text-3xl font-bold text-green-700 mt-2">
              {summary.total_electricity}
            </p>

            <p>kWh</p>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-gray-500 text-sm uppercase">
              Water
            </h2>

            <p className="text-3xl font-bold text-blue-700 mt-2">
              {summary.total_water}
            </p>

            <p>Litres</p>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-gray-500 text-sm uppercase">
              Waste
            </h2>

            <p className="text-3xl font-bold text-orange-600 mt-2">
              {summary.total_waste}
            </p>

            <p>Kg</p>

          </div>

          <div className="bg-green-700 text-white rounded-xl shadow p-6">

            <h2 className="uppercase text-sm">
              Sustainability Score
            </h2>

            <p className="text-5xl font-bold mt-2">
              {summary.sustainability_score}
            </p>

            <p>/100</p>

          </div>

        </div>

        <div className="bg-white rounded-xl shadow mt-8 p-8">

          <h2 className="text-2xl font-semibold mb-6">
            Sustainability Analytics
          </h2>

          <ChartSection chartData={chartData} />

        </div>

        <div className="bg-white rounded-xl shadow mt-8 p-8">

          <h2 className="text-2xl font-semibold mb-5">
            🤖 EcoPulse AI Insights
          </h2>

          <AIInsights insights={aiInsights} />

        </div>

      </div>

    </div>
  );
}