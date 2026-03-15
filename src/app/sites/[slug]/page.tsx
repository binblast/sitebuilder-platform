import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { SiteTemplate } from "@/components/templates";

type Params = Promise<{ slug: string }>;

export default async function PublicSitePage({ params }: { params: Params }) {
  const { slug } = await params;
  const site = await prisma.site.findUnique({
    where: { slug },
    include: { template: true },
  });
  if (!site || !site.published) notFound();

  const content = (() => {
    try {
      return (JSON.parse(site.content) as Record<string, string>) ?? {};
    } catch {
      return {};
    }
  })();

  return (
    <SiteTemplate slug={site.template.slug} content={content} />
  );
}
