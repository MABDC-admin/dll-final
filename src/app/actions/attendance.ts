"use server";

import db from "@/lib/db";
import crypto from "crypto";
import { revalidatePath } from "next/cache";

export async function getStudentsForKiosk() {
  // Fetch all students for the facial recognition simulation to pick from
  return db.prepare(`
    SELECT s.id, s.name, g.gradeLevel, g.section 
    FROM Student s
    JOIN GradeSection g ON s.gradeSectionId = g.id
  `).all();
}

export async function logAttendance(studentId: string) {
  const student = db.prepare(`
    SELECT s.*, g.gradeLevel, g.section 
    FROM Student s
    JOIN GradeSection g ON s.gradeSectionId = g.id
    WHERE s.id = ?
  `).get(studentId) as any;

  if (!student) return { success: false, error: "Student not found" };

  // Adjust for local timezone simulation (assuming standard JS Date uses local)
  const now = new Date();
  
  // Convert to local YYYY-MM-DD
  const dateStr = now.toLocaleDateString('en-CA'); // e.g. 2026-07-14
  
  const existing = db.prepare(`SELECT * FROM Attendance WHERE studentId = ? AND date = ?`).get(studentId, dateStr) as any;

  if (existing) {
    if (existing.timeOut) {
      return { success: false, error: `${student.name} has already timed out today.` };
    }
    // Time out
    db.prepare(`UPDATE Attendance SET timeOut = ? WHERE id = ?`).run(now.toISOString(), existing.id);
    revalidatePath('/teacher/attendance');
    
    return { 
      success: true, 
      action: 'TIMEOUT', 
      status: existing.status,
      student, 
      time: now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
    };
  } else {
    // Time in
    // Check if late. Late threshold is 8:00 AM local time
    const threshold = new Date(now);
    threshold.setHours(8, 0, 0, 0); 
    
    const status = now > threshold ? "LATE" : "PRESENT";
    
    db.prepare(`
      INSERT INTO Attendance (id, studentId, date, timeIn, status)
      VALUES (?, ?, ?, ?, ?)
    `).run(crypto.randomUUID(), studentId, dateStr, now.toISOString(), status);
    
    revalidatePath('/teacher/attendance');
    
    return { 
      success: true, 
      action: 'TIMEIN', 
      status, 
      student, 
      time: now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
    };
  }
}

export async function overrideAttendance(formData: FormData) {
  const studentId = formData.get("studentId") as string;
  const dateStr = formData.get("date") as string;
  const status = formData.get("status") as string;
  const remarks = formData.get("remarks") as string;

  if (!studentId || !dateStr || !status) return { success: false, error: "Missing fields" };

  const existing = db.prepare(`SELECT * FROM Attendance WHERE studentId = ? AND date = ?`).get(studentId, dateStr) as any;

  if (existing) {
    db.prepare(`
      UPDATE Attendance 
      SET status = ?, remarks = ?
      WHERE id = ?
    `).run(status, remarks || null, existing.id);
  } else {
    const now = new Date().toISOString();
    db.prepare(`
      INSERT INTO Attendance (id, studentId, date, timeIn, status, remarks)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(crypto.randomUUID(), studentId, dateStr, now, status, remarks || null);
  }

  revalidatePath('/teacher/attendance');
  return { success: true };
}
