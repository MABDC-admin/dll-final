import PageHeader from "@/components/PageHeader";
import DataTable from "@/components/DataTable";
import Badge from "@/components/Badge";
import styles from "./Queue.module.css";
import { requireRole } from "@/lib/auth";
import db from "@/lib/db";
import Link from "next/link";

export default async function ReviewQueuePage({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
  await requireRole("PRINCIPAL");
  
  const params = await searchParams;
  const filter = params.filter || 'SUBMITTED';
  
  let query = `
    SELECT l.*, u.name as teacherName, u.subject, u.grade 
    FROM LessonLog l
    JOIN User u ON l.teacherId = u.id
  `;
  
  const queryParams: any[] = [];
  
  if (filter !== 'ALL') {
    query += ` WHERE l.status = ?`;
    queryParams.push(filter);
  } else {
    query += ` WHERE l.status != 'DRAFT'`; // By default don't show drafts to principal
  }
  
  query += ` ORDER BY l.updatedAt DESC`;
  
  const logs = db.prepare(query).all(...queryParams) as any[];

  const columns = [
    { header: "TEACHER", accessor: "teacherName" as const },
    { header: "SUBJECT", accessor: "subject" as const },
    { header: "GRADE", accessor: "gradeSection" as const },
    { header: "DATE", accessor: "date" as const },
    { header: "TOPIC", accessor: (row: any) => row.topic || <span style={{color: '#999'}}>—</span> },
    { 
      header: "STATUS", 
      accessor: (row: any) => (
        <Badge variant={row.status.toLowerCase()}>{row.status}</Badge>
      ) 
    },
    { 
      header: "ACTION", 
      accessor: (row: any) => (
        <Link href={`/principal/review/${row.id}`} className={styles.actionBtn}>&odot; REVIEW</Link>
      ),
      align: "right" as const
    }
  ];

  return (
    <div className={styles.pageContainer}>
      <PageHeader 
        portal="PRINCIPAL PORTAL"
        title="Review queue"
        subtitle="Approve or send back weekly lesson logs with actionable feedback."
      />
      
      <div className={styles.content}>
        <div className={styles.tabs}>
          <Link href="?filter=SUBMITTED" className={`${styles.tab} ${filter === 'SUBMITTED' ? styles.activeTab : ''}`}>SUBMITTED</Link>
          <Link href="?filter=APPROVED" className={`${styles.tab} ${filter === 'APPROVED' ? styles.activeTab : ''}`}>APPROVED</Link>
          <Link href="?filter=REJECTED" className={`${styles.tab} ${filter === 'REJECTED' ? styles.activeTab : ''}`}>REJECTED</Link>
          <Link href="?filter=ALL" className={`${styles.tab} ${filter === 'ALL' ? styles.activeTab : ''}`}>ALL</Link>
        </div>
        
        <DataTable 
          data={logs} 
          columns={columns} 
          keyExtractor={(row) => row.id} 
        />
      </div>
    </div>
  );
}
