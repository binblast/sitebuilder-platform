import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";

export default async function PlansPage() {
  const session = await getServerSession(authOptions);
  const [plans, subscription] = await Promise.all([
    prisma.plan.findMany({ orderBy: { priceMonthly: "asc" } }),
    session?.user?.id
      ? prisma.subscription.findUnique({
          where: { userId: session.user.id },
          include: { plan: true },
        })
      : null,
  ]);

  const currentPlanId = subscription?.planId;

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-brand-900">Plans</h1>
      <div className="grid gap-6 sm:grid-cols-3">
        {plans.map((plan) => {
          const isCurrent = plan.id === currentPlanId;
          return (
            <div
              key={plan.id}
              className={`rounded-2xl border-2 p-8 ${
                isCurrent
                  ? "border-brand-500 bg-brand-50"
                  : "border-brand-100 bg-white"
              }`}
            >
              <h2 className="text-xl font-semibold text-brand-900">{plan.name}</h2>
              <p className="mt-2 text-3xl font-bold text-brand-700">
                {plan.priceMonthly === 0
                  ? "Free"
                  : `$${(plan.priceMonthly / 100).toFixed(2)}`}
                {plan.priceMonthly > 0 && (
                  <span className="text-base font-normal text-brand-600">/mo</span>
                )}
              </p>
              <ul className="mt-6 space-y-2 text-sm text-brand-700">
                <li>Up to {plan.maxSites} site(s)</li>
                <li>{plan.customDomain ? "Custom domain" : "Subdomain only"}</li>
                <li>All templates</li>
              </ul>
              {isCurrent ? (
                <p className="mt-6 text-sm font-medium text-brand-600">
                  Current plan
                </p>
              ) : (
                <p className="mt-6 text-sm text-brand-600">
                  Stripe checkout can be connected here. For now, new users get the
                  Free plan.
                </p>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-8 text-sm text-brand-600">
        <Link href="/dashboard" className="underline">Back to dashboard</Link>
      </p>
    </div>
  );
}
