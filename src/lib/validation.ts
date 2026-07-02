import { z } from "zod";

export const analyzeRequestSchema = z.object({
  ad: z.string().min(20, "Ad copy must be at least 20 characters long."),
  url: z.string()
    .transform((val) => /^https?:\/\//i.test(val) ? val : `https://${val}`)
    .pipe(z.string().url("Please provide a valid URL.")),
});

export const analyzeResponseSchema = z.object({
  score: z.number().min(0).max(100),
  categoryScores: z.object({
    persona: z.number().min(0).max(100),
    offer: z.number().min(0).max(100),
    productFraming: z.number().min(0).max(100),
    proof: z.number().min(0).max(100),
    objections: z.number().min(0).max(100),
    continuity: z.number().min(0).max(100),
  }),
  mismatches: z.array(z.string()),
  recommendations: z.array(z.string()),
  heroRewrite: z.object({
    headline: z.string(),
    subheadline: z.string(),
    cta: z.string(),
  }),
});
