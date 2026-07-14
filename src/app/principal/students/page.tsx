import PageHeader from "@/components/PageHeader";
import { requireRole } from "@/lib/auth";
import db from "@/lib/db";
import StudentModal from "./StudentModal";
import StudentRosterClient from "./StudentRosterClient";

export default async function StudentsPage() {
  await requireRole("PRINCIPAL");

  const students = db.prepare(`
    SELECT s.*, g.gradeLevel, g.section 
    FROM Student s
    JOIN GradeSection g ON s.gradeSectionId = g.id
    ORDER BY g.gradeLevel ASC, s.name ASC
  `).all() as any[];

  const gradeSections = db.prepare(`
    SELECT * FROM GradeSection 
    ORDER BY 
      CASE 
        WHEN gradeLevel = 'Kindergarten 1' THEN 0
        WHEN gradeLevel = 'Kindergarten 2' THEN 1
        ELSE CAST(SUBSTR(gradeLevel, 7) AS INTEGER) + 1
      END,
      section ASC
  `).all() as any[];

  const actionButton = <StudentModal gradeSections={gradeSections} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <PageHeader 
        portal="REGISTRAR"
        title="Student 360 Profiles"
        subtitle="Manage enrolled students, filter by class, and view detailed academic and attendance profiles."
        action={actionButton}
      />
      
      <StudentRosterClient students={students} gradeSections={gradeSections} />
    </div>
  );
}
