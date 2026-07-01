import { HeroRewrite } from "@/types/analysis";
import { Sparkles } from "lucide-react";

interface HeroRewriteProps {
  rewrite: HeroRewrite;
}

export default function HeroRewriteCard({ rewrite }: HeroRewriteProps) {
  if (!rewrite || !rewrite.headline) return null;

  return (
    <div className="border rounded-lg p-6 bg-gradient-to-br from-indigo-50 to-purple-50 shadow-sm mt-6">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-indigo-600" />
        <h2 className="text-xl font-semibold text-indigo-900">Suggested Hero Rewrite</h2>
      </div>
      
      <div className="bg-white p-8 rounded-md border border-indigo-100 text-center shadow-sm">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
          {rewrite.headline}
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          {rewrite.subheadline}
        </p>
        <button className="bg-indigo-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-indigo-700 transition-colors">
          {rewrite.cta}
        </button>
      </div>
    </div>
  );
}
