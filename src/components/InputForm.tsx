import { useState } from "react";
import { AnalysisRequest } from "@/types/analysis";

interface InputFormProps {
  onSubmit: (data: AnalysisRequest) => void;
  onClear: () => void;
  isLoading: boolean;
}

export default function InputForm({ onSubmit, onClear, isLoading }: InputFormProps) {
  const [ad, setAd] = useState("");
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || !ad || !url) return;
    onSubmit({ ad, url });
  };

  const handleClear = () => {
    if (isLoading) return;
    setAd("");
    setUrl("");
    onClear();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="ad" className="block text-sm font-medium mb-1">
          Advertisement Copy
        </label>
        <textarea
          id="ad"
          value={ad}
          onChange={(e) => setAd(e.target.value)}
          rows={4}
          className="w-full px-3 py-2 border rounded-md resize-none"
          placeholder="Paste your ad copy here..."
          required
          minLength={20}
        />
      </div>
      <div>
        <label htmlFor="url" className="block text-sm font-medium mb-1">
          Landing Page URL
        </label>
        <input
          type="url"
          id="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full px-3 py-2 border rounded-md"
          placeholder="https://example.com"
          required
        />
      </div>
      <div className="flex gap-4">
        <button
          type="button"
          onClick={handleClear}
          disabled={isLoading || (!ad && !url)}
          className="w-1/3 bg-gray-100 text-gray-700 py-2 rounded-md font-medium hover:bg-gray-200 disabled:opacity-50"
        >
          Clear
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="w-2/3 bg-black text-white py-2 rounded-md font-medium hover:bg-gray-800 disabled:opacity-50"
        >
          {isLoading ? "Analyzing..." : "Analyze Match"}
        </button>
      </div>
    </form>
  );
}
