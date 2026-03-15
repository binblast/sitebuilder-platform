"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Template = { id: string; name: string; slug: string; description: string | null };

export function CreateSiteForm({
  templates,
  defaultTemplateId,
}: {
  templates: Template[];
  defaultTemplateId?: string;
}) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [templateId, setTemplateId] = useState(
    defaultTemplateId ?? templates[0]?.id ?? ""
  );
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function slugFromName(value: string) {
    return value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function handleNameChange(value: string) {
    setName(value);
    if (!slug || slug === slugFromName(name)) setSlug(slugFromName(value));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await fetch("/api/sites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, slug, templateId }),
    });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok) {
      setError(data.error ?? "Failed to create site.");
      return;
    }
    router.push(`/dashboard/sites/${data.id}/edit`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-6 rounded-xl border border-brand-100 bg-white p-8 shadow-sm">
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
      )}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-brand-700">
          Site name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => handleNameChange(e.target.value)}
          required
          placeholder="My Awesome Site"
          className="mt-1 w-full rounded-lg border border-brand-200 px-4 py-2 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>
      <div>
        <label htmlFor="slug" className="block text-sm font-medium text-brand-700">
          URL slug
        </label>
        <p className="mt-0.5 text-xs text-brand-600">
          Your site will be at: /sites/<strong>{slug || "your-slug"}</strong>
        </p>
        <input
          id="slug"
          type="text"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          required
          pattern="[a-z0-9-]+"
          placeholder="my-awesome-site"
          className="mt-1 w-full rounded-lg border border-brand-200 px-4 py-2 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-brand-700">Template</label>
        <div className="mt-2 space-y-2">
          {templates.map((t) => (
            <label
              key={t.id}
              className="flex cursor-pointer items-start gap-3 rounded-lg border border-brand-100 p-4 hover:bg-brand-50/50"
            >
              <input
                type="radio"
                name="templateId"
                value={t.id}
                checked={templateId === t.id}
                onChange={() => setTemplateId(t.id)}
                className="mt-1"
              />
              <div>
                <span className="font-medium text-brand-900">{t.name}</span>
                {t.description && (
                  <p className="mt-0.5 text-sm text-brand-600">{t.description}</p>
                )}
              </div>
            </label>
          ))}
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-brand-600 py-3 font-medium text-white hover:bg-brand-700 disabled:opacity-50"
      >
        {loading ? "Creating…" : "Create site"}
      </button>
    </form>
  );
}
