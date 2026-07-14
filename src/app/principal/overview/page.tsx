import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import styles from "./Overview.module.css";
import { requireRole } from "@/lib/auth";
import db from "@/lib/db";
import Link from "next/link";

export default async function OverviewPage() {
  await requireRole("PRINCIPAL");

  const teacherCountRes = db.prepare(`SELECT COUNT(*) as count FROM User WHERE role = 'TEACHER'`).get() as any;
  const teacherCount = teacherCountRes.count;

  const totalLogsRes = db.prepare(`SELECT COUNT(*) as count FROM LessonLog`).get() as any;
  const totalLogs = totalLogsRes.count;

  const pendingLogsRes = db.prepare(`SELECT COUNT(*) as count FROM LessonLog WHERE status = 'SUBMITTED'`).get() as any;
  const pendingLogs = pendingLogsRes.count;

  const approvedLogsRes = db.prepare(`SELECT COUNT(*) as count FROM LessonLog WHERE status = 'APPROVED'`).get() as any;
  const approvedLogs = approvedLogsRes.count;

  const evaluatedLogsRes = db.prepare(`SELECT COUNT(*) as count FROM LessonLog WHERE status IN ('APPROVED', 'REJECTED')`).get() as any;
  const evaluatedLogs = evaluatedLogsRes.count;

  const approvalRate = evaluatedLogs > 0 ? Math.round((approvedLogs / evaluatedLogs) * 100) + '%' : 'N/A';

  return (
    <div className={styles.pageContainer}>
      <PageHeader 
        portal="PRINCIPAL PORTAL"
        title="School overview"
        subtitle="A birds-eye view of teaching quality, submission cadence, and items awaiting your review."
      />
      
      <div className={styles.content}>
        <div className={styles.statsRow}>
          <StatCard label="TEACHERS" value={teacherCount} />
          <StatCard label="TOTAL LOGS" value={totalLogs} />
          <StatCard label="APPROVAL RATE" value={approvalRate} />
          <StatCard label="PENDING REVIEW" value={pendingLogs} />
        </div>
        
        <div className={styles.mainGrid}>
          <div className={styles.chartSection}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Weekly submission trend</h2>
              <span className={styles.sectionMeta}>LAST 8 WEEKS</span>
            </div>
            <div className={styles.chartPlaceholder}>
              {/* Placeholder for Recharts line chart */}
              <div className={styles.chartLine}></div>
            </div>
          </div>
          
          <div className={styles.queueSection}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Needs review</h2>
              <Link href="/principal/queue" className={styles.sectionLink}>OPEN QUEUE &rarr;</Link>
            </div>
            {pendingLogs === 0 ? (
              <div className={styles.emptyQueue}>
                All caught up &check;
              </div>
            ) : (
              <div className={styles.emptyQueue} style={{ color: '#000' }}>
                You have {pendingLogs} item(s) awaiting your review.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
