"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type Field = { key: string; label: string; type: string };

export function SiteEditor({
  siteId,
  siteName,
  fields,
  initialContent,
}: {
  siteId: string;
  siteName: string;
  fields: Field[];
  initialContent: Record<string, string>;
}) {
  const [content, setContent] = useState<Record<string, string>>(initialContent);
  const [name, setName] = useState(siteName);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setContent(initialContent);
    setName(siteName);
  }, [siteId, initialContent, siteName]);

  function update(key: string, value: string) {
    setContent((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  async function handleSave() {
    setSaving(true);
    const res = await fetch(`/api/sites/${siteId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: JSON.stringify(content), name }),
    });
    setSaving(false);
    if (res.ok) {
      setSaved(true);
      router.refresh();
    }
  }

  return (
    <div className="max-w-2xl space-y-6 rounded-xl border border-brand-100 bg-white p-8 shadow-sm">
      <div>
        <label className="block text-sm font-medium text-brand-700">Site name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setSaved(false);
          }}
          className="mt-1 w-full rounded-lg border border-brand-200 px-4 py-2 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>
      {fields.map((f) => (
        <div key={f.key}>
          <label className="block text-sm font-medium text-brand-700">{f.label}</label>
          {f.type === "textarea" ? (
            <textarea
              value={content[f.key] ?? ""}
              onChange={(e) => update(f.key, e.target.value)}
              rows={3}
              className="mt-1 w-full rounded-lg border border-brand-200 px-4 py-2 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
          ) : (
            <input
              type="text"
              value={content[f.key] ?? ""}
              onChange={(e) => update(f.key, e.target.value)}
              className="mt-1 w-full rounded-lg border border-brand-200 px-4 py-2 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
          )}
        </div>
      ))}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="rounded-lg bg-brand-600 px-6 py-2 font-medium text-white hover:bg-brand-700 disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save changes"}
        </button>
        {saved && (
          <span className="text-sm text-green-600">Saved.</span>
        )}
      </div>
    </div>
  );
}
