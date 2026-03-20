import type { Keyword, Article, ToolComparison } from "./types";

export async function loadKeywords(): Promise<Keyword[]> {
  const res = await fetch("/data/keywords/index.json");
  if (!res.ok) return [];
  return res.json();
}

export async function loadArticle(keyword: string): Promise<Article | null> {
  const res = await fetch(`/data/articles/${keyword}.json`);
  if (!res.ok) return null;
  return res.json();
}

export async function loadToolComparison(keyword: string): Promise<ToolComparison | null> {
  const res = await fetch(`/data/tools/${keyword}.json`);
  if (!res.ok) return null;
  return res.json();
}
