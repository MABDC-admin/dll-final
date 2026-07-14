const Database = require('better-sqlite3');
const db = new Database('./dev.db', { verbose: console.log });

try {
  db.exec(`
    CREATE TABLE IF NOT EXISTS StudentGrade (
      id TEXT PRIMARY KEY,
      studentId TEXT NOT NULL,
      subjectId TEXT NOT NULL,
      quarter TEXT NOT NULL,
      grade INTEGER,
      FOREIGN KEY (studentId) REFERENCES Student(id),
      FOREIGN KEY (subjectId) REFERENCES Subject(id)
    );
  `);
  
  console.log("Migration successful: StudentGrade table created.");
} catch (e) {
  console.error("Migration failed:", e);
}
db.close();
