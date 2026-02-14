
export interface VisibilityMetric {
  label: string;
  score: number;
  description: string;
  trend: 'up' | 'down' | 'neutral';
}

export interface BrandAnalysis {
  brandName: string;
  websiteUrl: string;
  overallScore: number;
  metrics: {
    citation: VisibilityMetric;    // LLM Citation Frequency
    recommend: VisibilityMetric;   // Recommendability in category queries
    accuracy: VisibilityMetric;    // Knowledge Graph Accuracy
    sentiment: VisibilityMetric;   // LLM Persona Sentiment
  };
  insights: string[];
  recommendations: Recommendation[];
}

export interface Recommendation {
  title: string;
  impact: 'High' | 'Medium' | 'Low';
  action: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
}

export enum LoadingState {
  IDLE = 'IDLE',
  VERIFYING = 'VERIFYING',
  ANALYZING = 'ANALYZING',
  GENERATING = 'GENERATING',
  ERROR = 'ERROR'
}
