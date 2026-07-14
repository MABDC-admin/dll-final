"use server";

import db from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function reviewLessonLog(formData: FormData) {
  await requireRole("PRINCIPAL");
  
  const logId = formData.get("logId") as string;
  const feedback = formData.get("feedback") as string;
  const action = formData.get("action") as string; // 'approve' or 'reject'

  const status = action === 'approve' ? 'APPROVED' : 'REJECTED';

  db.prepare(`
    UPDATE LessonLog 
    SET status = ?, feedback = ?, updatedAt = ?
    WHERE id = ?
  `).run(status, feedback || null, new Date().toISOString(), logId);

  redirect('/principal/queue');
}
