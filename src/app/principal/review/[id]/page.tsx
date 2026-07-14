import { requireRole } from "@/lib/auth";
import db from "@/lib/db";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import Badge from "@/components/Badge";
import styles from "@/app/teacher/editor/Editor.module.css";
import { reviewLessonLog } from "@/app/actions/principal";
import ReviewClient from "./ReviewClient";

export default async function PrincipalReviewPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("PRINCIPAL");
  
  const { id } = await params;
  const log = db.prepare(`
    SELECT l.*, u.name as teacherName 
    FROM LessonLog l
    JOIN User u ON l.teacherId = u.id
    WHERE l.id = ?
  `).get(id) as any;
  
  if (!log) notFound();

  return <ReviewClient log={log} />;
}
