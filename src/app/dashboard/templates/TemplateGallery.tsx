"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TemplateCard } from "./TemplateCard";

type Template = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  type: string | null;
  topic: string | null;
};

export function TemplateGallery({
  initialTemplates,
  types,
  topics,
}: {
  initialTemplates: Template[];
  types: string[];
  topics: string[];
}) {
  const [search, setSearch] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<Set<string>>(new Set());
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let list = initialTemplates;
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          (t.description?.toLowerCase().includes(q)) ||
          (t.topic?.toLowerCase().includes(q)) ||
          (t.type?.toLowerCase().includes(q))
      );
    }
    if (selectedTypes.size > 0) {
      list = list.filter((t) => t.type && selectedTypes.has(t.type));
    }
    if (selectedTopic) {
      list = list.filter((t) => t.topic === selectedTopic);
    }
    return list;
  }, [initialTemplates, search, selectedTypes, selectedTopic]);

  function toggleType(type: string) {
    setSelectedTypes((prev) => {
      const next = new Set(prev);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="border-b border-slate-200 bg-slate-50/80">
        <div className="mx-auto max-w-4xl px-6 py-12 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Make any website template yours with ease.
          </h1>
          <p className="mt-3 text-slate-600">
            Explore customizable website templates. Pick one, add your content, and go live in minutes.
          </p>
          <div className="mx-auto mt-8 max-w-xl">
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="search"
                placeholder="Search for your site topic"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-slate-900 placeholder-slate-400 shadow-sm focus:border-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-400"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl gap-8 px-6 py-10">
        {/* Sidebar */}
        <aside className="w-56 shrink-0">
          <p className="text-sm font-medium text-slate-500">
            {filtered.length} {filtered.length === 1 ? "Result" : "Results"}
          </p>
          {types.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Type
              </h3>
              <ul className="mt-2 space-y-1.5">
                {types.map((type) => (
                  <li key={type}>
                    <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={selectedTypes.has(type)}
                        onChange={() => toggleType(type)}
                        className="h-4 w-4 rounded border-slate-300 text-slate-700 focus:ring-slate-400"
                      />
                      {type}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {topics.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Topic
              </h3>
              <ul className="mt-2 space-y-1">
                <li>
                  <button
                    type="button"
                    onClick={() => setSelectedTopic(null)}
                    className={`block w-full text-left text-sm ${selectedTopic === null ? "font-medium text-slate-900" : "text-slate-600 hover:text-slate-900"}`}
                  >
                    All Templates
                  </button>
                </li>
                {topics.map((topic) => (
                  <li key={topic}>
                    <button
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={`block w-full text-left text-sm ${selectedTopic === topic ? "font-medium text-slate-900" : "text-slate-600 hover:text-slate-900"}`}
                    >
                      {topic}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* Main grid */}
        <div className="min-w-0 flex-1">
          <h2 className="mb-6 text-lg font-semibold text-slate-900">
            {selectedTopic ? `${selectedTopic} Website Templates` : "Website Templates"} ({filtered.length})
          </h2>
          {filtered.length === 0 ? (
            <p className="py-12 text-center text-slate-500">
              No templates match your filters. Try a different search or clear filters.
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
            </div>
          )}

          {/* Bottom CTA - Squarespace-style */}
          <div className="mt-16 rounded-2xl border border-slate-200 bg-slate-900 p-10 text-white">
            <h3 className="text-xl font-semibold">Start with a template</h3>
            <p className="mt-2 max-w-xl text-slate-300">
              Pick a template above, add your content, and publish. You can change your template later. Hosting is included in your plan.
            </p>
            <Link
              href="/dashboard"
              className="mt-6 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-100"
            >
              Back to My sites
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
