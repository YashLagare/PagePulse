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
    offer: z.number().min(0).max(100),
    audience: z.number().min(0).max(100),
    cta: z.number().min(0).max(100),
    trust: z.number().min(0).max(100),
  }),
  mismatches: z.array(z.string()),
  recommendations: z.array(z.string()),
  heroRewrite: z.object({
    headline: z.string(),
    subheadline: z.string(),
    cta: z.string(),
  }),
});
