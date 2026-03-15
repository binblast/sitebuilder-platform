import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const site = await prisma.site.findFirst({
    where: { id, userId: session.user.id },
    include: { template: true },
  });
  if (!site) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(site);
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const site = await prisma.site.findFirst({
    where: { id, userId: session.user.id },
  });
  if (!site) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await req.json().catch(() => ({}));
  const { content, name, published } = body;
  const data: { content?: string; name?: string; published?: boolean } = {};
  if (typeof content === "string") data.content = content;
  if (typeof name === "string") data.name = name;
  if (typeof published === "boolean") data.published = published;

  const updated = await prisma.site.update({
    where: { id },
    data,
    include: { template: true },
  });
  return NextResponse.json(updated);
}
