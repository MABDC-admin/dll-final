"use client";

import PageHeader from "@/components/PageHeader";
import Badge from "@/components/Badge";
import styles from "@/app/teacher/editor/Editor.module.css";
import { reviewLessonLog } from "@/app/actions/principal";

export default function ReviewClient({ log }: { log: any }) {

  const actionButton = (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Badge variant={log.status.toLowerCase()}>{log.status}</Badge>
    </div>
  );

  return (
    <div className={styles.pageContainer}>
      <PageHeader 
        portal={`REVIEWING • ${log.teacherName.toUpperCase()}`}
        title={`${log.subject} — ${log.date}`}
        subtitle={`Reviewing ${log.teacherName}'s lesson log. Provide feedback below.`}
        action={actionButton}
      />

      <div className={styles.content}>
        <div className={styles.leftPane}>
          <div className={styles.section}>
            <div className={styles.sectionHeader}>METADATA</div>
            <div className={styles.inputGroup}>
              <label>Teacher</label>
              <input type="text" value={log.teacherName} readOnly />
            </div>
            <div className={styles.inputGroup}>
              <label>Grade & Section</label>
              <input type="text" value={log.gradeSection || ''} readOnly />
            </div>
            <div className={styles.inputGroup}>
              <label>Subject</label>
              <input type="text" value={log.subject} readOnly />
            </div>
            <div className={styles.inputGroup}>
              <label>Date</label>
              <input type="text" value={log.date} readOnly />
            </div>
          </div>
        </div>
        
        <div className={styles.rightPane}>
          <div className={styles.editorSection}>
            <h3 className={styles.editorLabel}>Topic / Lesson</h3>
            <div style={{ padding: '16px', background: '#fcfcfc', border: '1px solid #eee', borderRadius: '6px', minHeight: '120px', whiteSpace: 'pre-wrap' }}>
              {log.topic || <span style={{color: '#aaa'}}>No topic provided.</span>}
            </div>
          </div>
          
          <div className={styles.editorSection}>
            <h3 className={styles.editorLabel}>Remarks</h3>
            <div style={{ padding: '16px', background: '#fcfcfc', border: '1px solid #eee', borderRadius: '6px', minHeight: '80px', whiteSpace: 'pre-wrap' }}>
              {log.remarks || <span style={{color: '#aaa'}}>No remarks provided.</span>}
            </div>
          </div>

          <div style={{ marginTop: '40px', padding: '24px', background: '#f8f9fa', borderRadius: '8px', border: '1px solid #e9ecef' }}>
            <h3 className={styles.editorLabel} style={{ marginBottom: '16px' }}>Principal Decision</h3>
            <form action={reviewLessonLog}>
              <input type="hidden" name="logId" value={log.id} />
              
              <div className={styles.inputGroup} style={{ marginBottom: '16px' }}>
                <label>Feedback (Required if rejecting)</label>
                <textarea name="feedback" placeholder="Write constructive feedback for the teacher..." rows={4} defaultValue={log.feedback || ''}></textarea>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" name="action" value="approve" className={styles.primaryBtn} style={{ background: '#2e7d32', color: 'white', border: 'none' }}>
                  Approve DLL
                </button>
                <button type="submit" name="action" value="reject" className={styles.primaryBtn} style={{ background: '#c62828', color: 'white', border: 'none' }}>
                  Reject DLL
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
