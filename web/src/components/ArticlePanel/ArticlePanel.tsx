"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Article, Keyword } from "@/lib/types";
import { loadArticle } from "@/lib/data";

const STATUS_LABEL: Record<string, string> = {
  emerging: "Emerging",
  hot: "Hot",
  standard: "Standard",
  declining: "Declining",
  dead: "Dead",
};

const STATUS_COLOR: Record<string, string> = {
  emerging: "#34d399",
  hot: "#f97316",
  standard: "#60a5fa",
  declining: "#a78bfa",
  dead: "#6b7280",
};

interface Props {
  keyword: Keyword;
  onClose: () => void;
}

export default function ArticlePanel({ keyword, onClose }: Props) {
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    loadArticle(keyword.id).then((a) => {
      setArticle(a);
      setLoading(false);
    });
  }, [keyword.id]);

  return (
    <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between p-4 border-b border-[var(--border)]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-bold">{keyword.name}</h2>
            <span
              className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{
                backgroundColor: STATUS_COLOR[keyword.status] + "20",
                color: STATUS_COLOR[keyword.status],
              }}
            >
              {STATUS_LABEL[keyword.status]}
            </span>
          </div>
          {keyword.tags && (
            <div className="flex gap-1.5 mt-1">
              {keyword.tags.map((tag) => (
                <span key={tag} className="text-xs text-[var(--muted)] bg-[var(--border)] px-2 py-0.5 rounded">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <button onClick={onClose} className="text-[var(--muted)] hover:text-[var(--fg)] text-xl leading-none p-1">
          &times;
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {loading ? (
          <p className="text-[var(--muted)] text-sm">Loading...</p>
        ) : article ? (
          <div>
            {article.summary && (
              <p className="text-[var(--muted)] text-sm mb-4 italic">{article.summary}</p>
            )}
            <div className="prose prose-invert prose-sm max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.content}</ReactMarkdown>
            </div>
            {article.authorNote && (
              <div className="mt-6 p-3 border-l-2 border-[var(--accent)] bg-[var(--accent)]/5 text-sm">
                <p className="font-medium text-[var(--accent)] mb-1">Author Note</p>
                <p className="text-[var(--muted)]">{article.authorNote}</p>
              </div>
            )}
            {article.sources && article.sources.length > 0 && (
              <div className="mt-6">
                <h4 className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide mb-2">Sources</h4>
                <ul className="space-y-1">
                  {article.sources.map((s, i) => (
                    <li key={i} className="text-sm">
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--accent)] hover:underline"
                      >
                        {s.title}
                      </a>
                      {s.date && <span className="text-[var(--muted)] ml-2 text-xs">{s.date}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <p className="text-[var(--muted)] text-sm">No article available for this keyword yet.</p>
        )}
      </div>
    </div>
  );
}
