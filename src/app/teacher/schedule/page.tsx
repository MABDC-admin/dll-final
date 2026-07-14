import PageHeader from "@/components/PageHeader";
import styles from "./Schedule.module.css";
import { requireRole } from "@/lib/auth";
import db from "@/lib/db";
import ScheduleGrid from "./ScheduleGrid";

export default async function SchedulePage() {
  const user = await requireRole("TEACHER");

  const assignments = db.prepare(`
    SELECT sa.*, s.name as subjectName, g.gradeLevel, g.section
    FROM SubjectAssignment sa
    JOIN Subject s ON sa.subjectId = s.id
    JOIN GradeSection g ON sa.gradeSectionId = g.id
    WHERE sa.teacherId = ?
    ORDER BY sa.startTime ASC
  `).all(user.id) as any[];

  const students = db.prepare(`
    SELECT s.* 
    FROM Student s
    JOIN SubjectAssignment sa ON s.gradeSectionId = sa.gradeSectionId
    WHERE sa.teacherId = ?
    ORDER BY s.name ASC
  `).all(user.id) as any[];

  const colors = [
    { bg: '#e3f2fd', border: '#90caf9', text: '#0d47a1' },
    { bg: '#f3e5f5', border: '#ce93d8', text: '#4a148c' },
    { bg: '#e8f5e9', border: '#a5d6a7', text: '#1b5e20' },
    { bg: '#fff3e0', border: '#ffcc80', text: '#e65100' },
    { bg: '#ffebee', border: '#ef9a9a', text: '#b71c1c' }
  ];

  return (
    <div className={styles.pageContainer}>
      <PageHeader 
        portal="ACADEMICS"
        title="My Schedule"
        subtitle="Your weekly teaching timetable. Click on any class to view the student roster."
      />
      
      <div className={styles.content}>
        <ScheduleGrid assignments={assignments} students={students} colors={colors} />
      </div>
    </div>
  );
}
