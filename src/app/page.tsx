"use client";

import { useState } from "react";
import InputForm from "@/components/InputForm";
import ScoreCard from "@/components/ScoreCard";
import MismatchCard from "@/components/MismatchCard";
import RecommendationCard from "@/components/RecommendationCard";
import HeroRewriteCard from "@/components/HeroRewrite";
import { AnalysisRequest, AnalysisResponse } from "@/types/analysis";
import { Toaster, toast } from "react-hot-toast";

export default function Home() {
  const [status, setStatus] = useState<"Idle" | "Analyzing…" | "Success" | "Error">("Idle");
  const [result, setResult] = useState<AnalysisResponse | null>(null);

  const handleAnalyze = async (data: AnalysisRequest) => {
    setStatus("Analyzing…");
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Analysis failed");
      }

      setResult(json);
      setStatus("Success");
      toast.success("Analysis complete!");
    } catch (error) {
      console.error(error);
      setStatus("Error");
      toast.error(error instanceof Error ? error.message : "An error occurred");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <Toaster position="top-right" />
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-2">PagePulse</h1>
          <p className="text-gray-500">Ad → Landing Page Fit Analyzer</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <InputForm
            onSubmit={handleAnalyze}
            onClear={() => {
              setStatus("Idle");
              setResult(null);
            }}
            isLoading={status === "Analyzing…"}
          />
        </div>

        {status === "Analyzing…" && (
          <div className="text-center py-12 text-gray-500 animate-pulse">
            Analyzing...
          </div>
        )}

        {status === "Error" && (
          <div className="text-center py-12 text-red-500">
            An error occurred during analysis. Please try again.
          </div>
        )}

        {status === "Success" && result && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ScoreCard score={result.score} categoryScores={result.categoryScores} />
            <MismatchCard mismatches={result.mismatches} />
            <RecommendationCard recommendations={result.recommendations} />
            <HeroRewriteCard rewrite={result.heroRewrite} />
          </div>
        )}
      </div>
    </div>
  );
}
