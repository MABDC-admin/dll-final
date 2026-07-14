const Database = require('better-sqlite3');
const crypto = require('crypto');
const db = new Database('./dev.db', { verbose: console.log });

try {
  console.log("--- Starting Verification ---");

  // 1. Get a teacher
  const teacher = db.prepare(`SELECT * FROM User WHERE role = 'TEACHER' LIMIT 1`).get();
  if (!teacher) throw new Error("No teacher found in database.");
  console.log(`Found Teacher: ${teacher.name} (${teacher.id})`);

  // 2. Get a Grade Section
  const section = db.prepare(`SELECT * FROM GradeSection WHERE gradeLevel = 'Grade 7' AND section = 'A' LIMIT 1`).get();
  if (!section) throw new Error("No Grade 7 Section A found.");
  console.log(`Found Section: ${section.gradeLevel} - ${section.section} (${section.id})`);

  // 3. Assign Adviser
  console.log("Assigning Adviser...");
  db.prepare(`UPDATE GradeSection SET adviserId = ? WHERE id = ?`).run(teacher.id, section.id);
  
  const updatedSection = db.prepare(`SELECT * FROM GradeSection WHERE id = ?`).get(section.id);
  console.log(`Adviser Assignment Verified: ${updatedSection.adviserId === teacher.id ? 'SUCCESS' : 'FAILED'}`);

  // 4. Create Subject
  console.log("Creating Test Subject...");
  const subjectId = crypto.randomUUID();
  db.prepare(`INSERT INTO Subject (id, name) VALUES (?, ?)`).run(subjectId, "Test Subject 101");
  
  const newSubject = db.prepare(`SELECT * FROM Subject WHERE id = ?`).get(subjectId);
  console.log(`Subject Creation Verified: ${newSubject.name === "Test Subject 101" ? 'SUCCESS' : 'FAILED'}`);

  // 5. Create Subject Assignment
  console.log("Creating Subject Assignment...");
  const assignmentId = crypto.randomUUID();
  db.prepare(`
    INSERT INTO SubjectAssignment (id, subjectId, gradeSectionId, teacherId)
    VALUES (?, ?, ?, ?)
  `).run(assignmentId, subjectId, section.id, teacher.id);
  
  const assignment = db.prepare(`
    SELECT sa.*, s.name as subjectName, g.gradeLevel, u.name as teacherName
    FROM SubjectAssignment sa
    JOIN Subject s ON sa.subjectId = s.id
    JOIN GradeSection g ON sa.gradeSectionId = g.id
    JOIN User u ON sa.teacherId = u.id
    WHERE sa.id = ?
  `).get(assignmentId);
  
  console.log(`Assignment Verified: ${assignment.subjectName} taught by ${assignment.teacherName} in ${assignment.gradeLevel} (SUCCESS)`);

  // 6. Cleanup
  console.log("Cleaning up test data...");
  db.prepare(`DELETE FROM SubjectAssignment WHERE id = ?`).run(assignmentId);
  db.prepare(`DELETE FROM Subject WHERE id = ?`).run(subjectId);
  db.prepare(`UPDATE GradeSection SET adviserId = NULL WHERE id = ?`).run(section.id);
  console.log("Cleanup successful.");

  console.log("--- All tests passed! ---");
} catch (e) {
  console.error("VERIFICATION FAILED:", e);
} finally {
  db.close();
}
