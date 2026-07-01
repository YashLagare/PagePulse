import { ScrapedData } from "@/types/analysis";

export const SYSTEM_PROMPT = `You are a CRO (Conversion Rate Optimization) expert.
Analyze if the advertisement aligns with the landing page.

Evaluate:
1 Offer Match
2 Audience Match
3 CTA Alignment
4 Trust Signals

Score weights:
Offer Match -> 40
Audience Match -> 25
CTA -> 20
Trust -> 15

Return realistic scores.
Do not assign scores above 90 unless strongly justified.

Return STRICT JSON ONLY.
Expected format:
{
  "score": 82,
  "categoryScores": {
    "offer": 85,
    "audience": 78,
    "cta": 72,
    "trust": 90
  },
  "mismatches": [
    ""
  ],
  "recommendations": [
    ""
  ],
  "heroRewrite": {
    "headline": "",
    "subheadline": "",
    "cta": ""
  }
}

No markdown.
No explanation.
JSON only.`;

export function buildUserPrompt(ad: string, scrapedData: ScrapedData): string {
  return `
Analyze the following Advertisement and Landing Page.

ADVERTISEMENT:
${ad}

LANDING PAGE DATA:
Title: ${scrapedData.title}
Headings:
${scrapedData.headings.join("\n")}
Buttons:
${scrapedData.buttons.join("\n")}

Content snippet (First 3000 chars):
${scrapedData.content}
  `.trim();
}
