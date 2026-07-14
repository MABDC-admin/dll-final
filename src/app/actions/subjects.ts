"use server";

import db from "@/lib/db";
import { requireRole } from "@/lib/auth";
import crypto from "crypto";
import { revalidatePath } from "next/cache";

export async function createSubject(formData: FormData) {
  await requireRole("PRINCIPAL");
  const name = formData.get("name") as string;
  if (!name) return;

  try {
    db.prepare(`INSERT INTO Subject (id, name) VALUES (?, ?)`).run(crypto.randomUUID(), name);
  } catch (e) {
    // Ignore duplicates
  }
  revalidatePath('/principal/subjects');
}

export async function deleteSubject(formData: FormData) {
  await requireRole("PRINCIPAL");
  const id = formData.get("id") as string;
  db.prepare(`DELETE FROM Subject WHERE id = ?`).run(id);
  revalidatePath('/principal/subjects');
}

export async function createAssignment(formData: FormData) {
  await requireRole("PRINCIPAL");
  
  const subjectId = formData.get("subjectId") as string;
  const gradeSectionId = formData.get("gradeSectionId") as string;
  const teacherId = formData.get("teacherId") as string;
  const daysOfWeek = formData.get("daysOfWeek") as string;
  const startTime = formData.get("startTime") as string;
  const endTime = formData.get("endTime") as string;

  if (!subjectId || !gradeSectionId || !teacherId) return;

  db.prepare(`
    INSERT INTO SubjectAssignment (id, subjectId, gradeSectionId, teacherId, daysOfWeek, startTime, endTime)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(crypto.randomUUID(), subjectId, gradeSectionId, teacherId, daysOfWeek, startTime, endTime);
  
  revalidatePath('/principal/subjects');
}

export async function deleteAssignment(formData: FormData) {
  await requireRole("PRINCIPAL");
  const id = formData.get("id") as string;
  db.prepare(`DELETE FROM SubjectAssignment WHERE id = ?`).run(id);
  revalidatePath('/principal/subjects');
}
