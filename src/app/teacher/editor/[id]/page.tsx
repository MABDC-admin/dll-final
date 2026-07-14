import { requireRole } from "@/lib/auth";
import db from "@/lib/db";
import { notFound } from "next/navigation";
import EditorClient from "./EditorClient";

export default async function DynamicEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireRole("TEACHER");
  
  const { id } = await params;
  const log = db.prepare('SELECT * FROM LessonLog WHERE id = ? AND teacherId = ?').get(id, user.id) as any;
  if (!log) notFound();

  // Fetch all subjects and grade sections for the dropdowns
  const subjects = db.prepare('SELECT * FROM Subject ORDER BY name ASC').all() as any[];
  const gradeSections = db.prepare('SELECT * FROM GradeSection ORDER BY gradeLevel ASC, section ASC').all() as any[];

  return <EditorClient log={log} user={user} subjects={subjects} gradeSections={gradeSections} />;
}
