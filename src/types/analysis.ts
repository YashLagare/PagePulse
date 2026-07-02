export interface CategoryScores {
  persona: number;
  offer: number;
  productFraming: number;
  proof: number;
  objections: number;
  continuity: number;
}

export interface HeroRewrite {
  headline: string;
  subheadline: string;
  cta: string;
}

export interface AnalysisResponse {
  score: number;
  categoryScores: CategoryScores;
  mismatches: string[];
  recommendations: string[];
  heroRewrite: HeroRewrite;
}

export interface AnalysisRequest {
  ad: string;
  url: string;
}

export interface ScrapedData {
  title: string;
  headings: string[];
  buttons: string[];
  content: string;
}
