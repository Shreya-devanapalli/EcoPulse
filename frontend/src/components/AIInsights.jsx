export default function AIInsights({ insights }) {
  if (!insights) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-gray-500">
        Upload a dataset to generate AI-powered sustainability insights.
      </div>
    );
  }

  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-6 whitespace-pre-line leading-8">
      {insights}
    </div>
  );
}