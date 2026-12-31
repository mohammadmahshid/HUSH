import { Suspense } from "react";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/sign-out-button";
import { SiteHeader } from "@/components/site-header";
import { AdminAccessControls } from "./admin-access-controls";

export const instant = false;

export default function AdminPage() {
  return (
    <>
      <SiteHeader />
      <Suspense
        fallback={
          <main className="simple-page admin-page">
            <p>Loading administrator access...</p>
          </main>
        }
      >
        <AdminContent />
      </Suspense>
    </>
  );
}

async function AdminContent() {
  const admin = await requireRole(["admin"]);
  const supabase = await createClient();

  const { data: profiles, error: profilesError } = await supabase
    .from("profiles")
    .select("id, display_name, role, created_at")
    .order("created_at", { ascending: false });
  if (profilesError) {
    throw new Error(`Could not load user profiles: ${profilesError.message}`);
  }

  const { data: assignments, error: assignmentsError } = await supabase
    .from("counselor_student_assignments")
    .select("student_id, counselor_id");
  if (assignmentsError) {
    throw new Error(
      `Could not load counselor assignments: ${assignmentsError.message}`,
    );
  }

  return (
    <main className="simple-page admin-page">
      <div className="admin-heading">
        <div>
          <p className="section-label">Administrator access</p>
          <h1>HUSH accounts.</h1>
          <p>
            Signed in as {admin.display_name}. Manage account roles and
            counselor assignments. No journal entries or counseling notes are
            stored here.
          </p>
        </div>
        <SignOutButton />
      </div>
      <AdminAccessControls profiles={profiles} assignments={assignments} />
    </main>
  );
}
