import { CheckCircle2 } from "lucide-react";

interface RecommendationCardProps {
  recommendations: string[];
}

export default function RecommendationCard({ recommendations }: RecommendationCardProps) {
  if (!recommendations || recommendations.length === 0) {
    return null;
  }

  return (
    <div className="border rounded-lg p-6 bg-white shadow-sm mt-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-900">Recommendations</h2>
      <ul className="space-y-3">
        {recommendations.map((rec, index) => (
          <li key={index} className="flex items-start gap-2 text-gray-700 bg-blue-50 p-3 rounded border border-blue-100">
            <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
            <span>{rec}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
