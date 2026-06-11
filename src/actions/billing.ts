"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe/server";
import { PLANS, type PlanId, isStripeConfigured } from "@/lib/stripe/config";
import { TABLES } from "@/lib/supabase/tables";

export async function createCheckoutSession(planId: PlanId) {
  if (!isStripeConfigured()) {
    return { error: "Stripe не настроен. Добавьте ключи в .env.local" };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Требуется авторизация" };
  }

  const plan = PLANS[planId];
  if (!plan.stripePriceId) {
    return { error: "Неверный тарифный план" };
  }

  const stripe = getStripe();
  const admin = createServiceClient();

  const { data: profile } = await admin
    .from(TABLES.profiles)
    .select("stripe_customer_id, email")
    .eq("id", user.id)
    .single();

  let customerId = profile?.stripe_customer_id;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email ?? profile?.email ?? undefined,
      metadata: { supabase_user_id: user.id },
    });
    customerId = customer.id;

    await admin
      .from(TABLES.profiles)
      .update({ stripe_customer_id: customerId })
      .eq("id", user.id);
  }

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: plan.stripePriceId, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings?canceled=true`,
    metadata: {
      supabase_user_id: user.id,
      plan_id: planId,
    },
  });

  if (session.url) {
    redirect(session.url);
  }

  return { error: "Не удалось создать сессию оплаты" };
}

export async function createBillingPortalSession() {
  if (!isStripeConfigured()) {
    return { error: "Stripe не настроен" };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Требуется авторизация" };

  const admin = createServiceClient();
  const { data: profile } = await admin
    .from(TABLES.profiles)
    .select("stripe_customer_id")
    .eq("id", user.id)
    .single();

  if (!profile?.stripe_customer_id) {
    return { error: "Нет активной подписки" };
  }

  const stripe = getStripe();
  const session = await stripe.billingPortal.sessions.create({
    customer: profile.stripe_customer_id,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings`,
  });

  redirect(session.url);
}
