import { useState } from "react";
import api from "../services/api";

export default function UploadSection({
  setSummary,
  setChartData,
  setAiInsights,
}) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a CSV file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      setLoading(true);

      const response = await api.post("/upload", formData);

      setResult(response.data);

      setSummary(response.data.summary);

      setChartData(response.data.chart_data);

      // Call Gemini
      const aiResponse = await api.post("/ai-insights", {
        summary: response.data.summary,
      });

      setAiInsights(aiResponse.data.insights);

    } catch (error) {
      console.error(error);
      alert("Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-semibold mb-4">
        Upload Community Dataset
      </h2>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => setSelectedFile(e.target.files[0])}
      />

      <button
        onClick={handleUpload}
        className="ml-4 bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-lg"
      >
        {loading ? "Analyzing..." : "Upload & Analyze"}
      </button>

      {result && (
        <div className="mt-5 bg-green-50 border rounded-lg p-4">

          <h3 className="font-semibold text-green-700">
            Upload Successful ✅
          </h3>

          <p>
            <strong>File:</strong> {result.filename}
          </p>

          <p>
            <strong>Rows:</strong> {result.rows}
          </p>

        </div>
      )}

    </div>
  );
}