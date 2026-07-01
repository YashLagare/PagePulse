import { NextResponse } from "next/server";
import { analyzeRequestSchema, analyzeResponseSchema } from "@/lib/validation";
import { scrapeLandingPage } from "@/lib/scrape";
import { SYSTEM_PROMPT, buildUserPrompt } from "@/lib/prompt";
import { fetchAnalysisFromAI } from "@/lib/openai";
import { z } from "zod";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    const { ad, url } = analyzeRequestSchema.parse(body);

    const scrapedData = await scrapeLandingPage(url);

    const userPrompt = buildUserPrompt(ad, scrapedData);

    const rawAiResponse = await fetchAnalysisFromAI(SYSTEM_PROMPT, userPrompt);

    const validatedResponse = analyzeResponseSchema.parse(rawAiResponse);

    return NextResponse.json(validatedResponse);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: (error as any).errors },
        { status: 400 }
      );
    }

    const message = error instanceof Error ? error.message : "An unexpected error occurred.";
    console.error("API /analyze Error:", message);

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
