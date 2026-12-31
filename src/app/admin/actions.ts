"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { AppRole } from "@/lib/supabase/types";

export type AdminActionState = {
  message: string;
  success: boolean;
} | null;

const roles: readonly AppRole[] = ["student", "counselor", "admin"];
const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function changeUserRole(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  await requireRole(["admin"]);

  const userId = String(formData.get("userId") ?? "");
  const role = String(formData.get("role") ?? "");
  if (!uuidPattern.test(userId) || !roles.includes(role as AppRole)) {
    return { message: "Choose a valid user and role.", success: false };
  }

  const supabase = await createClient();
  const { error } = await supabase.rpc("set_user_role", {
    target_user_id: userId,
    new_role: role as AppRole,
  });
  if (error) {
    console.error("Could not update a HUSH user role.", error);
    return {
      message: "Role update failed. Check administrator permissions and try again.",
      success: false,
    };
  }

  revalidatePath("/admin");
  return { message: "Role updated.", success: true };
}

export async function assignCounselor(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  await requireRole(["admin"]);

  const studentId = String(formData.get("studentId") ?? "");
  const counselorId = String(formData.get("counselorId") ?? "");
  if (
    !uuidPattern.test(studentId) ||
    !uuidPattern.test(counselorId) ||
    studentId === counselorId
  ) {
    return { message: "Choose a valid student and counselor.", success: false };
  }

  const supabase = await createClient();
  const { error } = await supabase.rpc("assign_counselor", {
    target_student_id: studentId,
    target_counselor_id: counselorId,
  });
  if (error) {
    console.error("Could not assign a HUSH counselor.", error);
    return {
      message: "Assignment failed. Confirm the selected roles and try again.",
      success: false,
    };
  }

  revalidatePath("/admin");
  revalidatePath("/dashboard");
  return { message: "Counselor assigned.", success: true };
}
