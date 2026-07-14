const Database = require('better-sqlite3');
const db = new Database('./dev.db', { verbose: console.log });

try {
  db.exec(`
    CREATE TABLE IF NOT EXISTS Attendance (
      id TEXT PRIMARY KEY,
      studentId TEXT NOT NULL,
      date TEXT NOT NULL,
      timeIn DATETIME NOT NULL,
      timeOut DATETIME,
      status TEXT NOT NULL,
      FOREIGN KEY (studentId) REFERENCES Student(id)
    );
  `);
  
  console.log("Migration successful: Attendance table created.");
} catch (e) {
  console.error("Migration failed:", e);
}
db.close();
