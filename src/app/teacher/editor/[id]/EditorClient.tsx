"use client";

import PageHeader from "@/components/PageHeader";
import Badge from "@/components/Badge";
import styles from "../Editor.module.css";
import { submitLessonLog } from "@/app/actions/teacher";

export default function EditorClient({ log, user, subjects, gradeSections }: { log: any, user: any, subjects: any[], gradeSections: any[] }) {
  const isDraft = log.status === "DRAFT" || log.status === "REJECTED";

  const actionButton = (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Badge variant={log.status.toLowerCase()}>{log.status}</Badge>
      {isDraft && (
        <form action={submitLessonLog}>
          <input type="hidden" name="logId" value={log.id} />
        </form>
      )}
    </div>
  );

  return (
    <div className={styles.pageContainer}>
      <PageHeader 
        portal={`EDITING • DLL`}
        title={`${log.subject === 'Unassigned Subject' ? 'New DLL' : log.subject} — ${log.date}`}
        subtitle="Fill in today's lesson topic and remarks. Don't forget to save."
        action={actionButton}
      />
      
      {log.feedback && (
        <div style={{ padding: '16px', background: '#ffebee', color: '#c62828', borderRadius: '8px', marginBottom: '24px', border: '1px solid #ffcdd2' }}>
          <strong>Principal Feedback:</strong> {log.feedback}
        </div>
      )}

      <div className={styles.content}>
        <div className={styles.leftPane}>
          <div className={styles.section}>
            <div className={styles.sectionHeader}>TEACHER INFO</div>
            <div className={styles.inputGroup}>
              <label>Teacher</label>
              <input type="text" value={user.name} readOnly />
            </div>
            <p style={{ fontSize: '13px', color: '#666', marginTop: '16px' }}>
              Select the specific Subject and Grade & Section this DLL is intended for on the right side.
            </p>
          </div>
        </div>
        
        <div className={styles.rightPane}>
          <form action={submitLessonLog} id="dll-form">
            <input type="hidden" name="logId" value={log.id} />
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
              <div className={styles.editorSection} style={{ marginBottom: 0 }}>
                <h3 className={styles.editorLabel}>Subject</h3>
                <select name="subject" defaultValue={log.subject} disabled={!isDraft} style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px', background: '#fff' }} required>
                  <option value="Unassigned Subject" disabled>Select a subject...</option>
                  {subjects.map(sub => (
                    <option key={sub.id} value={sub.name}>{sub.name}</option>
                  ))}
                </select>
              </div>

              <div className={styles.editorSection} style={{ marginBottom: 0 }}>
                <h3 className={styles.editorLabel}>Grade & Section</h3>
                <select name="gradeSection" defaultValue={log.gradeSection} disabled={!isDraft} style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px', background: '#fff' }} required>
                  <option value="Unassigned Grade" disabled>Select grade/section...</option>
                  {gradeSections.map(gs => (
                    <option key={gs.id} value={`${gs.gradeLevel} - ${gs.section}`}>{gs.gradeLevel} - {gs.section}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.editorSection}>
              <h3 className={styles.editorLabel}>Date</h3>
              <input 
                type="date" 
                name="date" 
                defaultValue={log.date} 
                readOnly={!isDraft} 
                style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px', fontFamily: 'inherit' }}
                required 
              />
            </div>

            <div className={styles.editorSection}>
              <h3 className={styles.editorLabel}>Topic / Lesson</h3>
              <textarea 
                name="topic" 
                defaultValue={log.topic || ''} 
                placeholder="Write today's topic and learning objectives..." 
                rows={8} 
                readOnly={!isDraft}
                required
              ></textarea>
            </div>
            
            <div className={styles.editorSection}>
              <h3 className={styles.editorLabel}>Remarks</h3>
              <textarea 
                name="remarks" 
                defaultValue={log.remarks || ''} 
                placeholder="Write any remarks, reflections, or notes..." 
                rows={6} 
                readOnly={!isDraft}
              ></textarea>
            </div>

            {isDraft && (
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px' }}>
                <button type="submit" formAction="/api/teacher/save-draft" disabled style={{ background: '#f0f0f0', border: 'none', padding: '12px 24px', borderRadius: '6px', cursor: 'not-allowed', fontSize: '14px', fontWeight: 500 }}>
                  Draft Auto-Saves
                </button>
                <button type="submit" className={styles.primaryBtn} style={{ padding: '12px 24px', fontSize: '14px' }}>
                  Submit DLL
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
