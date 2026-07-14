import PageHeader from "@/components/PageHeader";
import styles from "./Subjects.module.css";
import { requireRole } from "@/lib/auth";
import db from "@/lib/db";
import { createSubject, deleteSubject, createAssignment, deleteAssignment } from "@/app/actions/subjects";

export default async function SubjectsPage() {
  await requireRole("PRINCIPAL");

  const subjects = db.prepare(`SELECT * FROM Subject ORDER BY name ASC`).all() as any[];
  const teachers = db.prepare(`SELECT id, name FROM User WHERE role = 'TEACHER' ORDER BY name ASC`).all() as any[];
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

  const assignments = db.prepare(`
    SELECT sa.id, s.name as subjectName, g.gradeLevel, g.section, u.name as teacherName, sa.daysOfWeek, sa.startTime, sa.endTime
    FROM SubjectAssignment sa
    JOIN Subject s ON sa.subjectId = s.id
    JOIN GradeSection g ON sa.gradeSectionId = g.id
    JOIN User u ON sa.teacherId = u.id
    ORDER BY g.gradeLevel ASC, g.section ASC
  `).all() as any[];

  return (
    <div className={styles.pageContainer}>
      <PageHeader 
        portal="ACADEMICS"
        title="Subjects & Assignments"
        subtitle="Manage the curriculum catalog and assign subjects to specific classes and teachers."
      />
      
      <div className={styles.content}>
        <div className={styles.splitGrid}>
          
          {/* LEFT PANE: CATALOG */}
          <div className={styles.pane}>
            <div className={styles.paneHeader}>
              <h2 className={styles.paneTitle}>Subject Catalog</h2>
            </div>
            
            <form action={createSubject} className={styles.addForm}>
              <input name="name" type="text" placeholder="New Subject Name (e.g. Science)" required className={styles.input} />
              <button type="submit" className={styles.btn}>Add Subject</button>
            </form>

            <div className={styles.list}>
              {subjects.map(s => (
                <div key={s.id} className={styles.listItem}>
                  <span>{s.name}</span>
                  <form action={deleteSubject}>
                    <input type="hidden" name="id" value={s.id} />
                    <button type="submit" className={styles.deleteBtn}>Delete</button>
                  </form>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT PANE: ASSIGNMENTS */}
          <div className={styles.pane}>
            <div className={styles.paneHeader}>
              <h2 className={styles.paneTitle}>Class Assignments</h2>
            </div>

            <form action={createAssignment} className={styles.assignmentForm}>
              <div className={styles.formRow}>
                <select name="subjectId" required className={styles.select}>
                  <option value="">-- Select Subject --</option>
                  {subjects.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
                <select name="gradeSectionId" required className={styles.select}>
                  <option value="">-- Select Class --</option>
                  {gradeSections.map(g => (
                    <option key={g.id} value={g.id}>{g.gradeLevel} - Sec {g.section}</option>
                  ))}
                </select>
              </div>
              <div className={styles.formRow}>
                <select name="teacherId" required className={styles.select}>
                  <option value="">-- Select Teacher --</option>
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
                <select name="daysOfWeek" required className={styles.select}>
                  <option value="M,W,F">M,W,F</option>
                  <option value="T,Th">T,Th</option>
                  <option value="Daily">Daily</option>
                  <option value="M,T,W,Th,F">M,T,W,Th,F</option>
                </select>
              </div>
              <div className={styles.formRow}>
                <input name="startTime" type="time" required defaultValue="08:00" className={styles.input} />
                <span style={{alignSelf: 'center', color: '#666'}}>to</span>
                <input name="endTime" type="time" required defaultValue="09:00" className={styles.input} />
                <button type="submit" className={styles.btn}>Assign</button>
              </div>
            </form>

            <div className={styles.list}>
              {assignments.map(a => (
                <div key={a.id} className={styles.assignmentItem}>
                  <div className={styles.assignmentInfo}>
                    <strong>{a.subjectName}</strong>
                    <span className={styles.assignmentMeta}>{a.gradeLevel} - {a.section} • {a.teacherName}</span>
                    <span className={styles.assignmentMeta} style={{color: '#888', fontSize: '12px'}}>{a.daysOfWeek} • {a.startTime} - {a.endTime}</span>
                  </div>
                  <form action={deleteAssignment}>
                    <input type="hidden" name="id" value={a.id} />
                    <button type="submit" className={styles.deleteBtn}>Remove</button>
                  </form>
                </div>
              ))}
              {assignments.length === 0 && <div style={{padding: '16px', color: '#666', textAlign: 'center'}}>No assignments yet.</div>}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
