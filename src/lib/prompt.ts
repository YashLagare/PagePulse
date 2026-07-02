import { ScrapedData } from "@/types/analysis";

export const SYSTEM_PROMPT = `You are a CRO (Conversion Rate Optimization) expert.
Analyze if the advertisement aligns with the landing page.

Evaluate gaps in:
1 Persona
2 Offer
3 Product Framing
4 Proof
5 Objections
6 Above-the-fold Continuity

Score weights:
Persona -> 20
Offer -> 20
Product Framing -> 20
Proof -> 15
Objections -> 15
Continuity -> 10

Return realistic scores.
Do not assign scores above 90 unless strongly justified.

Return STRICT JSON ONLY.
Expected format:
{
  "score": 82,
  "categoryScores": {
    "persona": 85,
    "offer": 78,
    "productFraming": 72,
    "proof": 90,
    "objections": 80,
    "continuity": 88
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
