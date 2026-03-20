"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Keyword, KeywordStatus } from "@/lib/types";
import { loadKeywords } from "@/lib/data";
import TimelineMap from "@/components/TimelineMap/TimelineMap";
import ArticlePanel from "@/components/ArticlePanel/ArticlePanel";
import ToolComparison from "@/components/ToolComparison/ToolComparison";

const ALL_STATUSES: { key: KeywordStatus; label: string; color: string }[] = [
  { key: "emerging", label: "Emerging", color: "#34d399" },
  { key: "hot", label: "Hot", color: "#f97316" },
  { key: "standard", label: "Standard", color: "#60a5fa" },
  { key: "declining", label: "Declining", color: "#a78bfa" },
  { key: "dead", label: "Dead", color: "#6b7280" },
];

const DEFAULT_FILTERS = new Set<KeywordStatus>(["hot", "standard"]);

export default function Home() {
  const [keywords, setKeywords] = useState<Keyword[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeFilters, setActiveFilters] = useState<Set<KeywordStatus>>(DEFAULT_FILTERS);

  useEffect(() => {
    loadKeywords().then(setKeywords);
  }, []);

  const filteredKeywords = useMemo(
    () => keywords.filter((k) => activeFilters.has(k.status)),
    [keywords, activeFilters],
  );

  const selected = keywords.find((k) => k.id === selectedId) ?? null;

  const handleSelect = useCallback((id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  const toggleFilter = useCallback((status: KeywordStatus) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(status)) {
        next.delete(status);
      } else {
        next.add(status);
      }
      return next;
    });
  }, []);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">AI Pulse</h1>
        <p className="text-[var(--muted)] mt-1">AI 트렌드의 흥망성쇠를 한눈에</p>
      </header>

      {/* Status filter */}
      <section className="mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-[var(--muted)] mr-1">Filter:</span>
          {ALL_STATUSES.map(({ key, label, color }) => (
            <button
              key={key}
              onClick={() => toggleFilter(key)}
              className={`text-xs px-2.5 py-1 rounded-full border transition-colors flex items-center gap-1.5 ${
                activeFilters.has(key)
                  ? "border-current"
                  : "border-[var(--border)] opacity-40"
              }`}
              style={{ color }}
            >
              <span
                className="inline-block w-2 h-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mb-8">
        <TimelineMap keywords={filteredKeywords} selectedId={selectedId} onSelect={handleSelect} />
      </section>

      {/* Keyword list (compact) */}
      <section className="mb-8">
        <div className="flex flex-wrap gap-2">
          {filteredKeywords.map((kw) => (
            <button
              key={kw.id}
              onClick={() => handleSelect(kw.id)}
              className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
                selectedId === kw.id
                  ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                  : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--muted)]"
              }`}
            >
              {kw.name}
            </button>
          ))}
        </div>
      </section>

      {/* Detail panel */}
      {selected && (
        <section className="space-y-6">
          <ArticlePanel keyword={selected} onClose={() => setSelectedId(null)} />
          <ToolComparison keywordId={selected.id} />
        </section>
      )}
    </main>
  );
}
