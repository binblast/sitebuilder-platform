import { prisma } from "@/lib/prisma";
import { TemplateGallery } from "./TemplateGallery";

export const dynamic = "force-dynamic";

export default async function TemplatesPage() {
  const templates = await prisma.template.findMany({
    orderBy: [{ topic: "asc" }, { name: "asc" }],
  });
  const types = Array.from(new Set(templates.map((t) => t.type).filter(Boolean))) as string[];
  const topics = Array.from(new Set(templates.map((t) => t.topic).filter(Boolean))).sort() as string[];
  return (
    <TemplateGallery
      initialTemplates={templates}
      types={types}
      topics={topics}
    />
  );
}
