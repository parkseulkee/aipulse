"use client";

import { useEffect, useState } from "react";
import type { ToolComparison as ToolComparisonType } from "@/lib/types";
import { loadToolComparison } from "@/lib/data";

interface Props {
  keywordId: string;
}

export default function ToolComparison({ keywordId }: Props) {
  const [data, setData] = useState<ToolComparisonType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    loadToolComparison(keywordId).then((d) => {
      setData(d);
      setLoading(false);
    });
  }, [keywordId]);

  if (loading) return <p className="text-[var(--muted)] text-sm p-4">Loading...</p>;
  if (!data) return null;

  return (
    <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg overflow-hidden">
      <div className="p-4 border-b border-[var(--border)]">
        <h3 className="font-semibold">Tool Comparison</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              <th className="text-left p-3 font-medium text-[var(--muted)]">Tool</th>
              <th className="text-left p-3 font-medium text-[var(--muted)]">Description</th>
              <th className="text-left p-3 font-medium text-emerald-400">Pros</th>
              <th className="text-left p-3 font-medium text-red-400">Cons</th>
              <th className="text-left p-3 font-medium text-[var(--muted)]">Best For</th>
            </tr>
          </thead>
          <tbody>
            {data.tools.map((tool) => (
              <tr key={tool.name} className="border-b border-[var(--border)] last:border-b-0">
                <td className="p-3 font-medium whitespace-nowrap">
                  {tool.url ? (
                    <a href={tool.url} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline">
                      {tool.name}
                    </a>
                  ) : (
                    tool.name
                  )}
                  {tool.github && (
                    <div className="text-xs text-[var(--muted)] mt-0.5">{tool.github}</div>
                  )}
                </td>
                <td className="p-3 text-[var(--muted)]">{tool.description}</td>
                <td className="p-3">
                  <ul className="space-y-0.5">
                    {tool.pros.map((p, i) => (
                      <li key={i} className="text-emerald-400/80 text-xs">+ {p}</li>
                    ))}
                  </ul>
                </td>
                <td className="p-3">
                  <ul className="space-y-0.5">
                    {tool.cons.map((c, i) => (
                      <li key={i} className="text-red-400/80 text-xs">- {c}</li>
                    ))}
                  </ul>
                </td>
                <td className="p-3 text-xs text-[var(--muted)]">{tool.bestFor || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data.verdict && (
        <div className="p-4 border-t border-[var(--border)] text-sm text-[var(--muted)] bg-[var(--accent)]/5">
          <span className="font-medium text-[var(--accent)]">Verdict: </span>
          {data.verdict}
        </div>
      )}
    </div>
  );
}
