import PageHeader from "@/components/PageHeader";
import DataTable from "@/components/DataTable";
import styles from "./Teachers.module.css";
import { requireRole } from "@/lib/auth";
import db from "@/lib/db";
import Link from "next/link";
import TeacherModal from "./TeacherModal";

export default async function TeachersPage() {
  await requireRole("PRINCIPAL");

  const teachers = db.prepare(`SELECT * FROM User WHERE role = 'TEACHER' ORDER BY name ASC`).all() as any[];

  const columns = [
    { header: "NAME", accessor: "name" as const },
    { header: "EMAIL", accessor: "email" as const },
    { header: "SUBJECT", accessor: "subject" as const },
    { header: "GRADE", accessor: "grade" as const },
    { 
      header: "", 
      accessor: () => <span className={styles.actionBtn}>🗑 REMOVE</span>,
      align: "right" as const
    }
  ];

  const actionButton = <TeacherModal />;

  return (
    <div className={styles.pageContainer}>
      <PageHeader 
        portal="FACULTY"
        title="Teachers"
        subtitle="Onboard teachers so they can start submitting Daily Lesson Logs."
        action={actionButton}
      />
      
      <div className={styles.content}>
        <DataTable 
          data={teachers} 
          columns={columns} 
          keyExtractor={(row) => row.id} 
        />
      </div>
    </div>
  );
}
