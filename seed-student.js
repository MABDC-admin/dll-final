const Database = require('better-sqlite3');
const crypto = require('crypto');
const db = new Database('./dev.db');

try {
  const grade = db.prepare("SELECT id FROM GradeSection WHERE gradeLevel='Grade 7' AND section='A'").get();
  if (grade) {
    db.prepare("INSERT INTO Student (id, name, lrn, gradeSectionId) VALUES (?, ?, ?, ?)").run(crypto.randomUUID(), 'Juan Dela Cruz', '123456789012', grade.id);
    console.log("Student seeded successfully.");
  }
} catch(e) {
  console.error(e);
}
db.close();
