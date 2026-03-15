import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const createSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/, "Slug: lowercase letters, numbers, hyphens only"),
  templateId: z.string().min(1),
});

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const sites = await prisma.site.findMany({
    where: { userId: session.user.id },
    include: { template: true },
  });
  return NextResponse.json(sites);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json().catch(() => ({}));
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const { name, slug, templateId } = parsed.data;

  const sub = await prisma.subscription.findUnique({
    where: { userId: session.user.id },
    include: { plan: true },
  });
  const maxSites = sub?.plan?.maxSites ?? 1;
  const count = await prisma.site.count({ where: { userId: session.user.id } });
  if (count >= maxSites) {
    return NextResponse.json(
      { error: "Site limit reached for your plan" },
      { status: 403 }
    );
  }

  const existing = await prisma.site.findUnique({ where: { slug } });
  if (existing) {
    return NextResponse.json({ error: "This URL slug is already taken" }, { status: 400 });
  }

  const template = await prisma.template.findUnique({
    where: { id: templateId },
  });
  if (!template) {
    return NextResponse.json({ error: "Template not found" }, { status: 404 });
  }

  const schemaJson = JSON.parse(template.schema) as { defaults?: Record<string, string> };
  const content = JSON.stringify(schemaJson.defaults ?? {});

  const site = await prisma.site.create({
    data: {
      userId: session.user.id,
      templateId,
      name,
      slug,
      content,
    },
    include: { template: true },
  });
  return NextResponse.json(site);
}
