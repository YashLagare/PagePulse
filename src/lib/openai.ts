import { AnalysisResponse } from "@/types/analysis";
import { analyzeResponseSchema } from "./validation";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = "google/gemini-2.5-flash";

function parseJsonSafely(text: string): AnalysisResponse {
  try {
    // Strip markdown code blocks
    const cleanedText = text.replace(/^```json\n/i, "").replace(/\n```$/i, "").trim();
    const jsonStart = cleanedText.indexOf("{");
    const jsonEnd = cleanedText.lastIndexOf("}");
    
    if (jsonStart === -1 || jsonEnd === -1) {
      throw new Error("No JSON object found in response");
    }
    
    const jsonString = cleanedText.substring(jsonStart, jsonEnd + 1);
    return JSON.parse(jsonString) as AnalysisResponse;
  } catch (error) {
    throw new Error(`Failed to parse AI response: ${error instanceof Error ? error.message : "Invalid JSON"}`);
  }
}

export async function fetchAnalysisFromAI(
  systemPrompt: string,
  userPrompt: string,
  retries = 1
): Promise<AnalysisResponse> {
  if (!OPENROUTER_API_KEY) {
    throw new Error("Missing OPENROUTER_API_KEY environment variable");
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "PagePulse"
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        response_format: { type: "json_object" },
        max_tokens: 800
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error("Empty response from AI");
    }

    const parsed = parseJsonSafely(content);
    
    try {
      return analyzeResponseSchema.parse(parsed);
    } catch (validationError) {
      throw new Error(`AI response failed schema validation: ${validationError instanceof Error ? validationError.message : "Unknown validation error"}`);
    }
  } catch (error) {
    if (retries > 0) {
      console.warn("AI fetch failed, retrying...", error);
      return fetchAnalysisFromAI(systemPrompt, userPrompt, retries - 1);
    }
    throw error;
  }
}
