import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const stripe =
  process.env.STRIPE_SECRET_KEY ?
    new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2025-02-24.acacia" })
  : null;

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe is not configured. Add STRIPE_SECRET_KEY to enable checkout." },
      { status: 503 }
    );
  }
  const body = await req.json().catch(() => ({}));
  const planSlug = (body.planSlug as string) ?? "pro";
  const plan = await prisma.plan.findUnique({ where: { slug: planSlug } });
  if (!plan || plan.priceMonthly === 0) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  const priceId = plan.stripePriceId;
  if (!priceId) {
    return NextResponse.json(
      { error: "This plan does not have a Stripe price yet. Create one in Stripe and set stripePriceId on the plan." },
      { status: 400 }
    );
  }
  let customerId: string | null = null;
  const sub = await prisma.subscription.findUnique({
    where: { userId: session.user.id },
  });
  if (sub?.stripeCustomerId) customerId = sub.stripeCustomerId;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: session.user.email ?? undefined,
      metadata: { userId: session.user.id },
    });
    customerId = customer.id;
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${appUrl}/dashboard?checkout=success`,
    cancel_url: `${appUrl}/dashboard/plans`,
    metadata: { userId: session.user.id, planId: plan.id },
    subscription_data: { metadata: { userId: session.user.id, planId: plan.id } },
  });

  return NextResponse.json({ url: checkoutSession.url });
}
