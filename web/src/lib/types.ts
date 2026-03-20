export type KeywordStatus = "emerging" | "hot" | "standard" | "declining" | "dead";

export interface TimelinePoint {
  date: string; // YYYY-MM
  intensity: number; // 0-10
}

export interface Keyword {
  id: string;
  name: string;
  status: KeywordStatus;
  firstSeen: string;
  timeline: TimelinePoint[];
  relatedTools?: string[];
  tags?: string[];
}

export interface ArticleSource {
  title: string;
  url: string;
  date?: string;
}

export interface Article {
  keyword: string;
  title: string;
  status: "draft" | "review" | "published";
  summary?: string;
  content: string;
  authorNote?: string;
  publishedAt?: string;
  sources?: ArticleSource[];
}

export interface Tool {
  name: string;
  url?: string;
  description: string;
  pros: string[];
  cons: string[];
  bestFor?: string;
  github?: string;
}

export interface ToolComparison {
  keyword: string;
  tools: Tool[];
  verdict?: string;
}
