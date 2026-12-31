import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const type = request.nextUrl.searchParams.get("type");
  const destination = new URL("/login", request.url);

  if (!tokenHash || type !== "signup") {
    destination.searchParams.set("status", "invalid-confirmation");
    return NextResponse.redirect(destination);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({
    token_hash: tokenHash,
    type,
  });

  if (error) {
    destination.searchParams.set("status", "confirmation-failed");
    return NextResponse.redirect(destination);
  }

  return NextResponse.redirect(new URL("/dashboard", request.url));
}
