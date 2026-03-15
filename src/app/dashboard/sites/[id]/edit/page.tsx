import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { SiteEditor } from "./SiteEditor";

type Params = Promise<{ id: string }>;

export default async function EditSitePage({ params }: { params: Params }) {
  const session = await getServerSession(authOptions);
  const { id } = await params;
  const site = await prisma.site.findFirst({
    where: { id, userId: session?.user?.id ?? "" },
    include: { template: true },
  });
  if (!site) notFound();

  let schema: { fields: { key: string; label: string; type: string }[] } = { fields: [] };
  try {
    const parsed = JSON.parse(site.template.schema) as { schema?: { fields: { key: string; label: string; type: string }[] } };
    schema = parsed.schema ?? { fields: [] };
  } catch {
    // ignore
  }

  let content: Record<string, string> = {};
  try {
    content = (JSON.parse(site.content) as Record<string, string>) ?? {};
  } catch {
    // ignore
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Link href="/dashboard" className="text-sm text-brand-600 hover:underline">
            ← Dashboard
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-brand-900">Edit: {site.name}</h1>
        </div>
        <a
          href={`/sites/${site.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-brand-200 px-4 py-2 text-sm font-medium text-brand-700 hover:bg-brand-50"
        >
          View site
        </a>
      </div>
      <SiteEditor
        siteId={site.id}
        siteName={site.name}
        fields={schema.fields}
        initialContent={content}
      />
    </div>
  );
}
