"use client";

import { useState } from "react";
import { ArrowRight, Layers } from "lucide-react";
import type { ArchitectureNode } from "@/types/portfolio";
import { cn } from "@/lib/utils";

export function ArchitectureExplorer({
  title,
  nodes,
}: {
  title: string;
  nodes: ArchitectureNode[];
}) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  if (!activeNode) return null;

  return (
    <section className="border-t border-b border-line py-8">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h3 className="font-heading text-2xl font-medium tracking-tight text-ink">
          {title}
        </h3>
        <p className="text-[13px] text-ink-muted">
          Select a stage to inspect its role and technologies.
        </p>
      </div>

      <div
        role="tablist"
        aria-label={`${title} pipeline stages`}
        className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
      >
        {nodes.map((node, index) => {
          const isSelected = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(node.id)}
              className={cn(
                "group relative flex cursor-pointer flex-col items-start p-4 text-left transition-colors",
                isSelected
                  ? "bg-elevated text-ink"
                  : "bg-canvas hover:bg-surface"
              )}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                  {String(index + 1).padStart(2, "0")} / {node.layer}
                </span>
                <ArrowRight
                  className={cn(
                    "h-3.5 w-3.5 shrink-0 transition-transform",
                    isSelected
                      ? "translate-x-0.5 text-accent"
                      : "text-ink-muted group-hover:translate-x-0.5"
                  )}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </div>
              <span
                className={cn(
                  "mt-1.5 font-heading text-[17px] leading-snug font-medium tracking-tight",
                  isSelected ? "text-accent" : "text-ink"
                )}
              >
                {node.label}
              </span>
              <span className="mt-1 font-mono text-[11px] text-ink-secondary">
                {node.tech}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-label={activeNode.label}
        className="mt-6 pt-2"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Layers className="h-4 w-4 text-accent" strokeWidth={1.6} aria-hidden="true" />
          <h4 className="font-heading text-xl text-ink">{activeNode.label}</h4>
          <span className="rounded-[4px] border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary">
            {activeNode.layer}
          </span>
        </div>
        <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-ink-secondary">
          {activeNode.summary}
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {activeNode.details.map((detail) => (
            <li
              key={detail}
              className="flex items-start gap-2 border-l-2 border-accent/40 pl-3 text-[14px] leading-relaxed text-ink"
            >
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
