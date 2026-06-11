import { Suspense } from "react";
import { getCurrentProfile, isDemoMode } from "@/lib/auth";
import { getAIProvider } from "@/lib/ai/provider";
import { SettingsView } from "@/components/settings/settings-view";

export default async function SettingsPage() {
  const profile = await getCurrentProfile();
  const aiProvider = getAIProvider();

  return (
    <Suspense>
      <SettingsView profile={profile} isDemoMode={isDemoMode()} aiProvider={aiProvider} />
    </Suspense>
  );
}
