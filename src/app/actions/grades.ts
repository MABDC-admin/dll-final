"use server";

import db from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function assignAdviser(gradeSectionId: string, teacherId: string | null) {
  await requireRole("PRINCIPAL");

  db.prepare(`
    UPDATE GradeSection 
    SET adviserId = ? 
    WHERE id = ?
  `).run(teacherId || null, gradeSectionId);
}
