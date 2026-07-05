import { useState } from "react";
import api from "../services/api";

export default function UploadSection() {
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
    } catch (error) {
      console.error(error);
      alert("Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">
      <h2 className="text-xl font-semibold mb-4">
        Upload Community Data
      </h2>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => setSelectedFile(e.target.files[0])}
      />

      <button
        onClick={handleUpload}
        className="ml-4 bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800"
      >
        {loading ? "Uploading..." : "Upload"}
      </button>

      {result && (
        <div className="mt-6 bg-green-50 p-4 rounded-lg border">
          <h3 className="font-semibold text-green-700">
            Upload Successful ✅
          </h3>

          <p>
            <strong>File:</strong> {result.filename}
          </p>

          <p>
            <strong>Rows:</strong> {result.rows}
          </p>

          <p>
            <strong>Columns:</strong>
          </p>

          <ul className="list-disc ml-6">
            {result.columns.map((col) => (
              <li key={col}>{col}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}