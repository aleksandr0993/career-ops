import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { createServiceClient } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe/server";
import { PLANS, type PlanId } from "@/lib/stripe/config";
import { TABLES } from "@/lib/supabase/tables";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  const stripe = getStripe();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const admin = createServiceClient();

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.supabase_user_id;
      const planId = session.metadata?.plan_id as PlanId | undefined;

      if (userId && planId && PLANS[planId]) {
        await admin
          .from(TABLES.profiles)
          .update({
            plan: planId,
            evaluations_limit: PLANS[planId].evaluationsLimit,
            stripe_customer_id: session.customer as string,
          })
          .eq("id", userId);
      }
      break;
    }

    case "customer.subscription.deleted":
    case "customer.subscription.updated": {
      const subscription = event.data.object as Stripe.Subscription;
      const customerId = subscription.customer as string;

      const { data: profile } = await admin
        .from(TABLES.profiles)
        .select("id")
        .eq("stripe_customer_id", customerId)
        .single();

      if (profile) {
        const isActive = subscription.status === "active";
        const planId =
          (subscription.metadata?.plan_id as PlanId) ??
          (isActive ? "pro" : "free");

        await admin
          .from(TABLES.profiles)
          .update({
            plan: isActive ? planId : "free",
            evaluations_limit: isActive
              ? PLANS[planId]?.evaluationsLimit ?? PLANS.pro.evaluationsLimit
              : PLANS.free.evaluationsLimit,
          })
          .eq("id", profile.id);
      }
      break;
    }
  }

  return NextResponse.json({ received: true });
}
