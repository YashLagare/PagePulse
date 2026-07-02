import { CategoryScores } from "@/types/analysis";

interface ScoreCardProps {
  score: number;
  categoryScores: CategoryScores;
}

function getColor(score: number) {
  if (score >= 80) return "text-green-600 bg-green-50 border-green-200";
  if (score >= 50) return "text-yellow-600 bg-yellow-50 border-yellow-200";
  return "text-red-600 bg-red-50 border-red-200";
}

function getScoreColor(score: number) {
  if (score >= 80) return "text-green-600";
  if (score >= 50) return "text-yellow-600";
  return "text-red-600";
}

export default function ScoreCard({ score, categoryScores }: ScoreCardProps) {
  return (
    <div className="border rounded-lg p-6 bg-white shadow-sm">
      <h2 className="text-xl font-semibold mb-4 text-center">Match Score</h2>
      
      <div className="flex justify-center mb-8">
        <div className={`text-6xl font-bold ${getScoreColor(score)}`}>
          {score}<span className="text-2xl text-gray-400">/100</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <ScoreItem label="Persona" score={categoryScores.persona} />
        <ScoreItem label="Offer" score={categoryScores.offer} />
        <ScoreItem label="Product Framing" score={categoryScores.productFraming} />
        <ScoreItem label="Proof" score={categoryScores.proof} />
        <ScoreItem label="Objections" score={categoryScores.objections} />
        <ScoreItem label="Continuity" score={categoryScores.continuity} />
      </div>
    </div>
  );
}

function ScoreItem({ label, score }: { label: string; score: number }) {
  return (
    <div className={`p-3 rounded border ${getColor(score)}`}>
      <div className="text-sm font-medium opacity-80">{label}</div>
      <div className="text-2xl font-bold">{score}</div>
    </div>
  );
}
