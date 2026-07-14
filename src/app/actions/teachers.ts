"use server";

import db from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { redirect } from "next/navigation";
import crypto from "crypto";

export async function createTeacher(formData: FormData) {
  await requireRole("PRINCIPAL");
  
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const subject = formData.get("subject") as string;
  const grade = formData.get("grade") as string;
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    throw new Error("Missing required fields");
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  try {
    db.prepare(`
      INSERT INTO User (id, name, email, password, role, subject, grade, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, name, email, password, 'TEACHER', subject || null, grade || null, now, now);
  } catch (error: any) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return { success: false, error: "A user with this email already exists" };
    }
    return { success: false, error: "An error occurred while creating the teacher." };
  }

  const { revalidatePath } = require("next/cache");
  revalidatePath('/principal/teachers');
  return { success: true };
}
