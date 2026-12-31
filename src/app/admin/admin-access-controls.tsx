"use client";

import { useActionState } from "react";
import {
  assignCounselor,
  changeUserRole,
  type AdminActionState,
} from "./actions";
import type { Profile } from "@/lib/supabase/types";

type Assignment = {
  student_id: string;
  counselor_id: string;
};

function ActionMessage({ state }: { state: AdminActionState }) {
  if (!state) return null;
  return (
    <p
      className={`admin-action-message${state.success ? " is-success" : ""}`}
      role={state.success ? "status" : "alert"}
    >
      {state.message}
    </p>
  );
}

function RoleControl({ profile }: { profile: Profile }) {
  const [state, action, pending] = useActionState(changeUserRole, null);

  return (
    <form action={action} className="admin-role-form">
      <input type="hidden" name="userId" value={profile.id} />
      <label className="visually-hidden" htmlFor={`role-${profile.id}`}>
        Role for {profile.display_name}
      </label>
      <select id={`role-${profile.id}`} name="role" defaultValue={profile.role}>
        <option value="student">Student</option>
        <option value="counselor">Counselor</option>
        <option value="admin">Administrator</option>
      </select>
      <button className="button button-outline" type="submit" disabled={pending}>
        {pending ? "Saving..." : "Update"}
      </button>
      <ActionMessage state={state} />
    </form>
  );
}

export function AdminAccessControls({
  profiles,
  assignments,
}: {
  profiles: Profile[];
  assignments: Assignment[];
}) {
  const [assignmentState, assignmentAction, assigning] = useActionState(
    assignCounselor,
    null,
  );
  const students = profiles.filter((profile) => profile.role === "student");
  const counselors = profiles.filter(
    (profile) => profile.role === "counselor",
  );

  return (
    <div className="admin-access">
      <section className="admin-assignment">
        <h2>Assign a counselor</h2>
        {students.length > 0 && counselors.length > 0 ? (
          <form action={assignmentAction} className="admin-assignment-form">
            <label>
              Student
              <select name="studentId" required defaultValue="">
                <option value="" disabled>
                  Choose a student
                </option>
                {students.map((student) => (
                  <option value={student.id} key={student.id}>
                    {student.display_name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Counselor
              <select name="counselorId" required defaultValue="">
                <option value="" disabled>
                  Choose a counselor
                </option>
                {counselors.map((counselor) => (
                  <option value={counselor.id} key={counselor.id}>
                    {counselor.display_name}
                  </option>
                ))}
              </select>
            </label>
            <button className="button button-dark" type="submit" disabled={assigning}>
              {assigning ? "Assigning..." : "Assign"}
            </button>
          </form>
        ) : (
          <p>
            Add at least one student and one counselor account before making
            assignments.
          </p>
        )}
        <ActionMessage state={assignmentState} />
        {assignments.length > 0 && (
          <ul className="admin-assignment-list">
            {assignments.map((assignment) => {
              const student = profiles.find(
                (profile) => profile.id === assignment.student_id,
              );
              const counselor = profiles.find(
                (profile) => profile.id === assignment.counselor_id,
              );
              return (
                <li key={`${assignment.student_id}-${assignment.counselor_id}`}>
                  <span>{student?.display_name ?? "Student"}</span>
                  <span>with</span>
                  <span>{counselor?.display_name ?? "Counselor"}</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="admin-user-section">
        <h2>Account access</h2>
        <p>
          Only administrators can change roles. Counselors can view the
          profiles of students assigned to them; students can view their own
          profile.
        </p>
        <div className="admin-user-list">
          {profiles.map((profile) => (
            <article className="admin-user-row" key={profile.id}>
              <div>
                <strong>{profile.display_name}</strong>
                <code>{profile.id}</code>
              </div>
              <RoleControl profile={profile} />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
