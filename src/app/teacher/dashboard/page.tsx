import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import DataTable from "@/components/DataTable";
import Badge from "@/components/Badge";
import styles from "./Dashboard.module.css";
import { requireRole } from "@/lib/auth";
import db from "@/lib/db";
import { createLessonLog } from "@/app/actions/teacher";
import Link from "next/link";

export default async function DashboardPage() {
  const user = await requireRole("TEACHER");
  
  const logs = db.prepare(`SELECT * FROM LessonLog WHERE teacherId = ? ORDER BY createdAt DESC`).all(user.id) as any[];

  const drafts = logs.filter(l => l.status === 'DRAFT').length;
  const submitted = logs.filter(l => l.status === 'SUBMITTED').length;
  const approved = logs.filter(l => l.status === 'APPROVED').length;
  const rejected = logs.filter(l => l.status === 'REJECTED').length;

  const columns = [
    { header: "DATE", accessor: "date" as const },
    { header: "SUBJECT", accessor: "subject" as const },
    { header: "TOPIC", accessor: (row: any) => row.topic || <span style={{color: '#999'}}>Draft...</span> },
    { 
      header: "STATUS", 
      accessor: (row: any) => (
        <Badge variant={row.status.toLowerCase()}>{row.status}</Badge>
      ) 
    },
    { 
      header: "ACTION", 
      accessor: (row: any) => (
        <Link href={`/teacher/editor/${row.id}`} className={styles.actionBtn}>OPEN &rarr;</Link>
      ),
      align: "right" as const
    }
  ];

  const actionButton = (
    <form action={createLessonLog}>
      <button type="submit" className={styles.primaryBtn}>+ New DLL</button>
    </form>
  );

  return (
    <div className={styles.pageContainer}>
      <PageHeader 
        portal={`WELCOME BACK, ${user.name.toUpperCase().split(' ')[0]}`}
        title="Your teaching ledger"
        subtitle="Plan the week ahead, track submissions, and act on principal feedback."
        action={actionButton}
      />
      
      <div className={styles.content}>
        <div className={styles.statsRow}>
          <StatCard label="DRAFTS" value={drafts} icon={<span style={{fontSize: "10px"}}>📄</span>} />
          <StatCard label="SUBMITTED" value={submitted} icon={<span style={{fontSize: "10px"}}>🕒</span>} />
          <StatCard label="APPROVED" value={approved} icon={<span style={{fontSize: "10px"}}>✓</span>} />
          <StatCard label="REJECTED" value={rejected} icon={<span style={{fontSize: "10px"}}>✕</span>} />
        </div>
        
        <div className={styles.recentSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Recent lesson logs</h2>
            <span className={styles.sectionLink}>VIEW ALL &rarr;</span>
          </div>
          
          <DataTable 
            data={logs} 
            columns={columns} 
            keyExtractor={(row) => row.id} 
          />
        </div>
      </div>
    </div>
  );
}
