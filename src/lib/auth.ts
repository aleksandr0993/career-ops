import { createClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";
import type { Profile } from "@/types";

export async function getCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function getCurrentProfile(): Promise<Profile | null> {
  const user = await getCurrentUser();
  if (!user) return null;

  const supabase = await createClient();
  const { data } = await supabase
    .from(TABLES.profiles)
    .select("*")
    .eq("id", user.id)
    .single();

  return data as Profile | null;
}

export async function getEffectiveUserId(): Promise<string> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Требуется авторизация. Войдите в аккаунт.");
  }
  return user.id;
}

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(url && key && !url.includes("your-project"));
}

export function isDemoMode(): boolean {
  return !isSupabaseConfigured();
}

export async function checkEvaluationLimit(userId: string): Promise<{
  allowed: boolean;
  used: number;
  limit: number;
  plan: string;
}> {
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from(TABLES.profiles)
    .select("evaluations_used, evaluations_limit, plan")
    .eq("id", userId)
    .single();

  const used = profile?.evaluations_used ?? 0;
  const limit = profile?.evaluations_limit ?? 5;
  const plan = profile?.plan ?? "free";

  return {
    allowed: used < limit,
    used,
    limit,
    plan,
  };
}

export async function incrementEvaluationUsage(userId: string) {
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from(TABLES.profiles)
    .select("evaluations_used")
    .eq("id", userId)
    .single();

  await supabase
    .from(TABLES.profiles)
    .update({ evaluations_used: (profile?.evaluations_used ?? 0) + 1 })
    .eq("id", userId);
}
