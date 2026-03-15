"use client";

import Link from "next/link";

type Template = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  type: string | null;
  topic: string | null;
};

const previewStyles: Record<string, { bg: string; accent: string; sample: string }> = {
  landing: {
    bg: "bg-gradient-to-br from-slate-50 to-slate-100",
    accent: "bg-sky-500",
    sample: "Build something amazing",
  },
  portfolio: {
    bg: "bg-gradient-to-br from-amber-50 to-orange-50",
    accent: "bg-amber-600",
    sample: "Jane Doe · Designer",
  },
  blog: {
    bg: "bg-gradient-to-br from-emerald-50 to-teal-50",
    accent: "bg-emerald-600",
    sample: "My Blog · Thoughts",
  },
};

export function TemplateCard({ template }: { template: Template }) {
  const style = previewStyles[template.slug] ?? previewStyles.landing;
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      {/* Preview thumbnail */}
      <div className={`aspect-[4/3] ${style.bg} flex flex-col items-center justify-center p-6`}>
        <div className={`h-2 w-16 rounded-full ${style.accent} opacity-80`} />
        <p className="mt-4 text-center text-sm font-medium text-slate-600 line-clamp-2">
          {style.sample}
        </p>
        <div className="mt-3 flex gap-2">
          <div className="h-1.5 w-12 rounded bg-slate-300/80" />
          <div className="h-1.5 w-8 rounded bg-slate-300/80" />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          {template.type && (
            <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
              {template.type}
            </span>
          )}
          {template.topic && (
            <span className="text-xs text-slate-400">{template.topic}</span>
          )}
        </div>
        <h3 className="mt-2 font-semibold text-slate-900">{template.name}</h3>
        {template.description && (
          <p className="mt-1 line-clamp-2 text-sm text-slate-600">
            {template.description}
          </p>
        )}
        <Link
          href={`/dashboard/sites/new?templateId=${template.id}`}
          className="mt-4 inline-block w-full rounded-lg border border-slate-300 bg-white py-2.5 text-center text-sm font-medium text-slate-800 transition hover:bg-slate-50"
        >
          Use template
        </Link>
      </div>
    </div>
  );
}
