import PageHeader from "@/components/PageHeader";
import styles from "./Logs.module.css";
import { requireRole } from "@/lib/auth";
import db from "@/lib/db";
import { createLessonLog } from "@/app/actions/teacher";
import LogsClient from "./LogsClient";

export default async function LogsPage() {
  const user = await requireRole("TEACHER");

  const logs = db.prepare(`
    SELECT * FROM LessonLog 
    WHERE teacherId = ? 
    ORDER BY createdAt DESC
  `).all(user.id) as any[];

  const actionButton = (
    <form action={createLessonLog}>
      <button type="submit" className={styles.primaryBtn}>+ New DLL</button>
    </form>
  );

  return (
    <div className={styles.pageContainer}>
      <PageHeader 
        portal="LEDGER"
        title="My lesson logs"
        subtitle="Every weekly plan you've drafted, submitted, or archived."
        action={actionButton}
      />
      
      <LogsClient logs={logs} />
    </div>
  );
}
