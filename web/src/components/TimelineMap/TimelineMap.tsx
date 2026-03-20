"use client";

import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import type { Keyword } from "@/lib/types";

const STATUS_COLOR: Record<string, string> = {
  emerging: "#34d399",
  hot: "#f97316",
  standard: "#60a5fa",
  declining: "#a78bfa",
  dead: "#6b7280",
};

const STATUS_LABEL: Record<string, string> = {
  emerging: "Emerging",
  hot: "Hot",
  standard: "Standard",
  declining: "Declining",
  dead: "Dead",
};

interface Props {
  keywords: Keyword[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function TimelineMap({ keywords, selectedId, onSelect }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 400 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const { width } = entries[0].contentRect;
      setDimensions({ width, height: Math.max(300, Math.min(500, width * 0.5)) });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!svgRef.current || keywords.length === 0) return;

    const { width, height } = dimensions;
    const margin = { top: 20, right: 140, bottom: 40, left: 40 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const allDates = keywords.flatMap((k) => k.timeline.map((t) => t.date));
    const parseDate = d3.timeParse("%Y-%m");
    const dateExtent = d3.extent(allDates.map((d) => parseDate(d)!)) as [Date, Date];

    const x = d3.scaleTime().domain(dateExtent).range([0, innerW]);
    const y = d3.scaleLinear().domain([0, 10]).range([innerH, 0]);

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const g = svg
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Grid
    g.append("g")
      .attr("class", "grid")
      .attr("transform", `translate(0,${innerH})`)
      .call(d3.axisBottom(x).ticks(6).tickSize(-innerH).tickFormat(() => ""))
      .call((g) => g.select(".domain").remove())
      .call((g) => g.selectAll("line").attr("stroke", "#262626"));

    // X axis
    g.append("g")
      .attr("transform", `translate(0,${innerH})`)
      .call(d3.axisBottom(x).ticks(6).tickFormat((d) => d3.timeFormat("%Y-%m")(d as Date)))
      .call((g) => g.select(".domain").attr("stroke", "#404040"))
      .call((g) => g.selectAll("text").attr("fill", "#737373").attr("font-size", "11px"));

    // Y axis
    g.append("g")
      .call(d3.axisLeft(y).ticks(5))
      .call((g) => g.select(".domain").remove())
      .call((g) => g.selectAll("line").remove())
      .call((g) => g.selectAll("text").attr("fill", "#737373").attr("font-size", "11px"));

    const line = d3
      .line<{ date: string; intensity: number }>()
      .x((d) => x(parseDate(d.date)!))
      .y((d) => y(d.intensity))
      .curve(d3.curveMonotoneX);

    // Lines
    keywords.forEach((kw) => {
      const isSelected = kw.id === selectedId;
      const color = STATUS_COLOR[kw.status] || "#6b7280";

      g.append("path")
        .datum(kw.timeline)
        .attr("d", line)
        .attr("fill", "none")
        .attr("stroke", color)
        .attr("stroke-width", isSelected ? 3 : 1.5)
        .attr("opacity", selectedId && !isSelected ? 0.2 : 0.8)
        .attr("cursor", "pointer")
        .on("click", () => onSelect(kw.id));

      // End label
      const last = kw.timeline[kw.timeline.length - 1];
      if (last) {
        g.append("text")
          .attr("x", x(parseDate(last.date)!) + 6)
          .attr("y", y(last.intensity))
          .attr("fill", color)
          .attr("font-size", isSelected ? "12px" : "10px")
          .attr("font-weight", isSelected ? "bold" : "normal")
          .attr("opacity", selectedId && !isSelected ? 0.3 : 1)
          .attr("dominant-baseline", "middle")
          .attr("cursor", "pointer")
          .text(kw.name.length > 25 ? kw.name.slice(0, 22) + "..." : kw.name)
          .on("click", () => onSelect(kw.id));
      }
    });
  }, [keywords, selectedId, onSelect, dimensions]);

  return (
    <div ref={containerRef} className="w-full">
      <div className="flex items-center gap-4 mb-3 flex-wrap">
        <h2 className="text-lg font-semibold">AI Trend Timeline</h2>
        <div className="flex gap-3 text-xs">
          {Object.entries(STATUS_LABEL).map(([key, label]) => (
            <span key={key} className="flex items-center gap-1">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: STATUS_COLOR[key] }}
              />
              {label}
            </span>
          ))}
        </div>
      </div>
      <svg ref={svgRef} className="w-full" />
    </div>
  );
}
