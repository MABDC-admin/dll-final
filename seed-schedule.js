const Database = require('better-sqlite3');
const crypto = require('crypto');
const db = new Database('./dev.db');

try {
  const teacherId = 't1'; // Maria Santos

  const math = db.prepare("SELECT id FROM Subject WHERE name='Mathematics'").get();
  const science = db.prepare("SELECT id FROM Subject WHERE name='Science'").get();
  const grade = db.prepare("SELECT id FROM GradeSection WHERE gradeLevel='Grade 7' AND section='A'").get();

  const insert = db.prepare(`
    INSERT INTO SubjectAssignment (id, subjectId, gradeSectionId, teacherId, daysOfWeek, startTime, endTime) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  if (math && grade) {
    insert.run(crypto.randomUUID(), math.id, grade.id, teacherId, 'M,W,F', '08:00', '09:00');
  }

  if (science && grade) {
    insert.run(crypto.randomUUID(), science.id, grade.id, teacherId, 'T,Th', '10:00', '11:30');
  }

  console.log("Seeded successfully.");
} catch (e) {
  console.error(e);
}
db.close();
