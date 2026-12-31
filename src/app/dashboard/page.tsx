import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { requireProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/sign-out-button";
import { SiteHeader } from "@/components/site-header";

export const instant = false;

type DashboardPageProps = {
  searchParams: Promise<{ access?: string }>;
};

export default function DashboardPage(props: DashboardPageProps) {
  return (
    <>
      <SiteHeader />
      <Suspense
        fallback={
          <main className="simple-page dashboard-page">
            <p>Loading your HUSH space...</p>
          </main>
        }
      >
        <DashboardContent searchParams={props.searchParams} />
      </Suspense>
    </>
  );
}

async function DashboardContent({ searchParams }: DashboardPageProps) {
  const profile = await requireProfile();
  const { access } = await searchParams;
  if (profile.role === "admin") {
    redirect("/admin");
  }

  const assignedStudents =
    profile.role === "counselor"
      ? await getAssignedStudents(profile.id)
      : [];

  return (
    <main className="simple-page dashboard-page">
      <div className="dashboard-heading">
        <div>
          <p className="section-label">
            {profile.role === "counselor" ? "Counselor space" : "Student space"}
          </p>
          <h1>Welcome, {profile.display_name}.</h1>
          <p>
            {profile.role === "counselor"
              ? "Only students assigned by an administrator appear here."
              : "Your space to explore HUSH at your own pace."}
          </p>
          {access === "denied" && (
            <p className="auth-message is-error" role="alert">
              Your account does not have permission to access that page.
            </p>
          )}
        </div>
        <SignOutButton />
      </div>

      {profile.role === "counselor" ? (
        <section className="dashboard-section">
          <h2>Assigned students</h2>
          {assignedStudents.length > 0 ? (
            <ul className="dashboard-student-list">
              {assignedStudents.map((student) => (
                <li key={student.id}>{student.display_name}</li>
              ))}
            </ul>
          ) : (
            <p>No student profiles are assigned to you yet.</p>
          )}
          <p className="privacy-note">
            This prototype stores no journal entries or counseling notes.
          </p>
        </section>
      ) : (
        <section className="dashboard-pillars" aria-label="HUSH spaces">
          {[
            ["Prevent", "Notice, pause, and find support early."],
            ["Connect", "Build belonging and practice reaching out."],
            ["Discover", "Explore your strengths and interests."],
            ["Support", "Find a trusted adult when you need one."],
          ].map(([name, description]) => (
            <Link
              href={`/${name.toLowerCase()}`}
              className="dashboard-pillar"
              key={name}
            >
              <span>{description}</span>
              <strong>{name}</strong>
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          ))}
        </section>
      )}
    </main>
  );
}

async function getAssignedStudents(counselorId: string) {
  const supabase = await createClient();
  const { data: assignments, error: assignmentError } = await supabase
    .from("counselor_student_assignments")
    .select("student_id")
    .eq("counselor_id", counselorId);

  if (assignmentError) {
    throw new Error(
      `Could not load assigned students: ${assignmentError.message}`,
    );
  }

  const studentIds = assignments.map((assignment) => assignment.student_id);
  if (studentIds.length === 0) {
    return [];
  }

  const { data: students, error: studentError } = await supabase
    .from("profiles")
    .select("id, display_name")
    .in("id", studentIds);

  if (studentError) {
    throw new Error(`Could not load student profiles: ${studentError.message}`);
  }

  return students;
}
