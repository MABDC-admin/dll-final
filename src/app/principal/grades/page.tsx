import PageHeader from "@/components/PageHeader";
import DataTable from "@/components/DataTable";
import styles from "@/app/principal/teachers/Teachers.module.css";
import { requireRole } from "@/lib/auth";
import db from "@/lib/db";
import AdviserSelect from "./AdviserSelect";

export default async function GradesPage() {
  await requireRole("PRINCIPAL");

  // Fetch all teachers for the select dropdown
  const teachers = db.prepare(`SELECT id, name FROM User WHERE role = 'TEACHER' ORDER BY name ASC`).all() as any[];

  // Fetch all grade sections with their assigned advisers
  const gradeSections = db.prepare(`
    SELECT g.*, u.name as adviserName
    FROM GradeSection g
    LEFT JOIN User u ON g.adviserId = u.id
    ORDER BY 
      CASE 
        WHEN g.gradeLevel = 'Kindergarten 1' THEN 0
        WHEN g.gradeLevel = 'Kindergarten 2' THEN 1
        ELSE CAST(SUBSTR(g.gradeLevel, 7) AS INTEGER) + 1
      END,
      g.section ASC
  `).all() as any[];

  const columns = [
    { header: "GRADE LEVEL", accessor: "gradeLevel" as const },
    { header: "SECTION", accessor: "section" as const },
    { 
      header: "ADVISER / HOMEROOM TEACHER", 
      accessor: (row: any) => (
        <AdviserSelect 
          gradeSectionId={row.id} 
          currentAdviserId={row.adviserId} 
          teachers={teachers} 
        />
      )
    }
  ];

  return (
    <div className={styles.pageContainer}>
      <PageHeader 
        portal="ACADEMICS"
        title="Grade Levels"
        subtitle="Manage sections and assign homeroom advisers for each class."
      />
      
      <div className={styles.content}>
        <DataTable 
          data={gradeSections} 
          columns={columns} 
          keyExtractor={(row) => row.id} 
        />
      </div>
    </div>
  );
}
