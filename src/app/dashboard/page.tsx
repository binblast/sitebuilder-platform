import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const [sites, subscription] = await Promise.all([
    prisma.site.findMany({
      where: { userId: session.user.id },
      include: { template: true },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.subscription.findUnique({
      where: { userId: session.user.id },
      include: { plan: true },
    }),
  ]);

  const plan = subscription?.plan;
  const maxSites = plan?.maxSites ?? 1;
  const canCreate = sites.length < maxSites;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-900">My sites</h1>
        {canCreate ? (
          <Link
            href="/dashboard/templates"
            className="rounded-lg bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-700"
          >
            Create site
          </Link>
        ) : (
          <p className="text-sm text-brand-600">
            Plan limit reached ({sites.length}/{maxSites}).{" "}
            <Link href="/dashboard/plans" className="underline">Upgrade</Link>
          </p>
        )}
      </div>

      {subscription && (
        <div className="mb-6 rounded-lg border border-brand-100 bg-white p-4">
          <p className="text-sm text-brand-600">
            Current plan: <strong>{plan?.name}</strong>
            {plan?.priceMonthly ? ` — $${(plan.priceMonthly / 100).toFixed(2)}/mo` : " (Free)"}
          </p>
        </div>
      )}

      {sites.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-brand-200 bg-white p-12 text-center">
          <p className="text-brand-600">You don&apos;t have any sites yet.</p>
          <Link
            href="/dashboard/templates"
            className="mt-4 inline-block rounded-lg bg-brand-600 px-6 py-2 font-medium text-white hover:bg-brand-700"
          >
            Create your first site
          </Link>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sites.map((site) => (
            <li
              key={site.id}
              className="rounded-xl border border-brand-100 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <h2 className="font-semibold text-brand-900">{site.name}</h2>
              <p className="mt-1 text-sm text-brand-600">{site.template.name} template</p>
              <div className="mt-4 flex gap-2">
                <Link
                  href={`/dashboard/sites/${site.id}/edit`}
                  className="rounded-lg border border-brand-200 px-3 py-1.5 text-sm font-medium text-brand-700 hover:bg-brand-50"
                >
                  Edit
                </Link>
                <a
                  href={`/sites/${site.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-brand-100 px-3 py-1.5 text-sm font-medium text-brand-700 hover:bg-brand-200"
                >
                  View
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
