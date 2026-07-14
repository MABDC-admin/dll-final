"use server";

import db from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { redirect } from "next/navigation";
import crypto from "crypto";

export async function createLessonLog() {
  const user = await requireRole("TEACHER");
  
  const id = crypto.randomUUID();
  const date = new Date().toISOString().split('T')[0]; // Current date
  const now = new Date().toISOString();
  
  db.prepare(`
    INSERT INTO LessonLog (id, date, subject, gradeSection, status, teacherId, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, date, user.subject || "Unassigned Subject", user.grade || "Unassigned Grade", "DRAFT", user.id, now, now);
  
  redirect(`/teacher/editor/${id}`);
}

export async function updateLessonLog(formData: FormData) {
  const user = await requireRole("TEACHER");
  const logId = formData.get("logId") as string;
  
  const subject = formData.get("subject") as string;
  const gradeSection = formData.get("gradeSection") as string;
  const date = formData.get("date") as string;
  const topic = formData.get("topic") as string;
  const remarks = formData.get("remarks") as string;

  db.prepare(`
    UPDATE LessonLog 
    SET subject = ?, gradeSection = ?, date = ?, topic = ?, remarks = ?, updatedAt = ?
    WHERE id = ? AND teacherId = ?
  `).run(subject || user.subject || "Unassigned Subject", gradeSection || user.grade || "Unassigned Grade", date, topic, remarks, new Date().toISOString(), logId, user.id);
}

export async function submitLessonLog(formData: FormData) {
  const user = await requireRole("TEACHER");
  const logId = formData.get("logId") as string;

  // First ensure any pending edits are saved
  await updateLessonLog(formData);

  db.prepare(`
    UPDATE LessonLog 
    SET status = 'SUBMITTED', updatedAt = ?
    WHERE id = ? AND teacherId = ?
  `).run(new Date().toISOString(), logId, user.id);

  redirect('/teacher/dashboard');
}
