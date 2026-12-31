import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { AppRole, Profile } from "@/lib/supabase/types";

export const getCurrentProfile = cache(async (): Promise<Profile | null> => {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createClient();
  const { data: claimsData, error: claimsError } =
    await supabase.auth.getClaims();

  if (claimsError) {
    if (claimsError.status === 401) {
      return null;
    }
    throw claimsError;
  }

  const userId = claimsData?.claims?.sub;
  if (typeof userId !== "string") {
    return null;
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("id, display_name, role, created_at")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load the signed-in profile: ${error.message}`);
  }
  if (!data) {
    throw new Error(
      "The signed-in account has no profile. Apply the HUSH Supabase migration.",
    );
  }

  return data;
});

export async function requireProfile() {
  const profile = await getCurrentProfile();
  if (!profile) {
    redirect("/login");
  }
  return profile;
}

export async function requireRole(allowedRoles: readonly AppRole[]) {
  const profile = await requireProfile();
  if (!allowedRoles.includes(profile.role)) {
    redirect("/dashboard?access=denied");
  }
  return profile;
}
