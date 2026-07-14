const Database = require('better-sqlite3');
const db = new Database('./dev.db', { verbose: console.log });

try {
  db.exec(`
    CREATE TABLE IF NOT EXISTS Student (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      lrn TEXT,
      gradeSectionId TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (gradeSectionId) REFERENCES GradeSection(id)
    );
  `);
  
  console.log("Migration successful: Student table created.");
} catch (e) {
  console.error("Migration failed:", e);
}
db.close();
