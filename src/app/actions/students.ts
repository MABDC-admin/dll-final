"use server";

import db from "@/lib/db";
import { requireRole } from "@/lib/auth";
import crypto from "crypto";
import { revalidatePath } from "next/cache";

export async function createStudent(formData: FormData) {
  await requireRole("PRINCIPAL");
  
  const name = formData.get("name") as string;
  const lrn = formData.get("lrn") as string;
  const gradeSectionId = formData.get("gradeSectionId") as string;

  if (!name || !gradeSectionId) {
    return { success: false, error: "Name and Grade Section are required." };
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  try {
    db.prepare(`
      INSERT INTO Student (id, name, lrn, gradeSectionId, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(id, name, lrn || null, gradeSectionId, now, now);
  } catch (error: any) {
    return { success: false, error: "An error occurred while creating the student." };
  }

  revalidatePath('/principal/students');
  return { success: true };
}

export async function deleteStudent(formData: FormData) {
  await requireRole("PRINCIPAL");
  const id = formData.get("id") as string;
  
  if (!id) return;
  
  db.prepare(`DELETE FROM Student WHERE id = ?`).run(id);
  revalidatePath('/principal/students');
}
