import { SiteHeader } from "@/components/site-header";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { LoginForm } from "./login-form";

type LoginPageProps = {
  searchParams: Promise<{ status?: string }>;
};

export const instant = false;

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { status } = await searchParams;

  return (
    <>
      <SiteHeader />
      <main className="simple-page auth-page">
        <p className="section-label">Student access</p>
        <h1>Enter HUSH.</h1>
        <LoginForm
          authConfigured={isSupabaseConfigured()}
          confirmationStatus={status}
        />
      </main>
    </>
  );
}
