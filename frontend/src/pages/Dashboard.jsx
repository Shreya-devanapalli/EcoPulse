import UploadSection from "../components/UploadSection";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-100">
      
      {/* Header */}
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

      {/* Main */}
      <div className="max-w-7xl mx-auto p-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-gray-500">Electricity</h2>

            <p className="text-3xl font-bold mt-2">
              245 kWh
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-gray-500">
              Water
            </h2>

            <p className="text-3xl font-bold mt-2">
              12,400 L
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-gray-500">
              Waste
            </h2>

            <p className="text-3xl font-bold mt-2">
              28 kg
            </p>
          </div>

          <div className="bg-green-700 text-white rounded-xl shadow p-6">
            <h2>
              Sustainability Score
            </h2>

            <p className="text-4xl font-bold mt-2">
              84
            </p>

            <p className="text-green-200">
              Excellent
            </p>
          </div>

        </div>

        <div className="mt-10 bg-white rounded-xl shadow p-8">

  <h2 className="text-2xl font-semibold mb-6">
    Community Analytics
  </h2>

  <div className="h-48 flex items-center justify-center text-gray-400 border rounded-lg">
    Charts Coming Soon...
  </div>

  <UploadSection />

</div>

      </div>

    </div>
  );
}