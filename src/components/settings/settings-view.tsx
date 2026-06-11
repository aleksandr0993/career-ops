"use client";

import { useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Loader2, Zap, Crown, Users } from "lucide-react";
import { createCheckoutSession, createBillingPortalSession } from "@/actions/billing";
import { PLANS, isStripeConfigured } from "@/lib/stripe/config";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Profile } from "@/types";

interface SettingsViewProps {
  profile: Profile | null;
  isDemoMode: boolean;
  aiProvider: string;
}

export function SettingsView({ profile, isDemoMode, aiProvider }: SettingsViewProps) {
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const stripeConfigured = isStripeConfigured();

  const success = searchParams.get("success");
  const canceled = searchParams.get("canceled");

  function handleUpgrade(planId: "pro" | "team") {
    startTransition(async () => {
      await createCheckoutSession(planId);
    });
  }

  function handleManageBilling() {
    startTransition(async () => {
      await createBillingPortalSession();
    });
  }

  const currentPlan = profile?.plan ?? "free";

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Настройки</h1>
        <p className="text-muted-foreground">Аккаунт, тариф и конфигурация</p>
      </div>

      {success && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          Подписка активирована! Лимит оценок обновлён.
        </div>
      )}
      {canceled && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Оплата отменена.
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Использование</CardTitle>
          <CardDescription>Оценки в этом месяце</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold">
                {profile?.evaluations_used ?? 0}
                <span className="text-lg font-normal text-muted-foreground">
                  {" "}
                  / {profile?.evaluations_limit ?? 5}
                </span>
              </p>
              <p className="text-sm text-muted-foreground">
                Тариф:{" "}
                <Badge variant="secondary">{PLANS[currentPlan as keyof typeof PLANS]?.name ?? "Free"}</Badge>
              </p>
            </div>
            {profile?.stripe_customer_id && stripeConfigured && (
              <Button variant="outline" onClick={handleManageBilling} disabled={isPending}>
                Управление подпиской
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {(
          [
            { id: "free" as const, icon: Check, highlight: currentPlan === "free" },
            { id: "pro" as const, icon: Zap, highlight: currentPlan === "pro" },
            { id: "team" as const, icon: Users, highlight: currentPlan === "team" },
          ] as const
        ).map(({ id, icon: Icon, highlight }) => {
          const plan = PLANS[id];
          return (
            <Card key={id} className={highlight ? "border-primary ring-1 ring-primary" : ""}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-primary" />
                  {highlight && <Badge>Текущий</Badge>}
                </div>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>
                  {plan.price === 0 ? "Бесплатно" : `$${plan.price}/мес`}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm">{plan.evaluationsLimit} оценок/мес</p>
                {id !== "free" && currentPlan === "free" && stripeConfigured && (
                  <Button
                    className="w-full"
                    size="sm"
                    onClick={() => handleUpgrade(id)}
                    disabled={isPending || !plan.stripePriceId}
                  >
                    {isPending ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      `Перейти на ${plan.name}`
                    )}
                  </Button>
                )}
                {id !== "free" && !stripeConfigured && (
                  <p className="text-xs text-muted-foreground">
                    Добавьте STRIPE_* ключи для оплаты
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="h-5 w-5" />
            Окружение
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span>База данных</span>
            <Badge variant={isDemoMode ? "warning" : "success"}>
              {isDemoMode ? "Demo" : "Supabase"}
            </Badge>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>AI Provider</span>
            <Badge variant={aiProvider === "mock" ? "warning" : "success"}>
              {aiProvider}
            </Badge>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>Stripe</span>
            <Badge variant={stripeConfigured ? "success" : "secondary"}>
              {stripeConfigured ? "Подключён" : "Не настроен"}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
