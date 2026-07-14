const db = require('better-sqlite3')('./dev.db');

try {
  db.exec(`
    DROP TABLE IF EXISTS LessonDay;
    DROP TABLE IF EXISTS LessonLog;
    
    CREATE TABLE LessonLog (
      id TEXT PRIMARY KEY,
      date TEXT NOT NULL,
      subject TEXT NOT NULL,
      gradeSection TEXT NOT NULL,
      topic TEXT,
      remarks TEXT,
      status TEXT NOT NULL,
      feedback TEXT,
      teacherId TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY (teacherId) REFERENCES User(id)
    );
  `);
  console.log("Migration complete!");
} catch (e) {
  console.error("Migration failed:", e);
}
