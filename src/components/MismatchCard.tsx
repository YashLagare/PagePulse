import { AlertCircle } from "lucide-react";

interface MismatchCardProps {
  mismatches: string[];
}

export default function MismatchCard({ mismatches }: MismatchCardProps) {
  if (!mismatches || mismatches.length === 0) {
    return (
      <div className="border rounded-lg p-6 bg-white shadow-sm">
        <h2 className="text-xl font-semibold mb-4 text-gray-900">Mismatches</h2>
        <p className="text-gray-500">No major mismatches found!</p>
      </div>
    );
  }

  return (
    <div className="border rounded-lg p-6 bg-white shadow-sm">
      <h2 className="text-xl font-semibold mb-4 text-gray-900">Mismatches</h2>
      <ul className="space-y-3">
        {mismatches.map((mismatch, index) => (
          <li key={index} className="flex items-start gap-2 text-gray-700 bg-red-50 p-3 rounded border border-red-100">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <span>{mismatch}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
