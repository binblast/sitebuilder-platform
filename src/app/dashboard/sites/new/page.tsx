import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { CreateSiteForm } from "./CreateSiteForm";

type Props = { searchParams: Promise<{ templateId?: string }> };

export default async function NewSitePage({ searchParams }: Props) {
  const { templateId: templateIdParam } = await searchParams;
  const templates = await prisma.template.findMany({
    orderBy: { name: "asc" },
  });
  const defaultTemplateId =
    templateIdParam && templates.some((t) => t.id === templateIdParam)
      ? templateIdParam
      : undefined;
  return (
    <div>
      <Link href="/dashboard/templates" className="text-sm text-brand-600 hover:underline">
        ← Templates
      </Link>
      <h1 className="mt-2 mb-8 text-2xl font-bold text-brand-900">Create a new site</h1>
      <CreateSiteForm templates={templates} defaultTemplateId={defaultTemplateId} />
    </div>
  );
}
