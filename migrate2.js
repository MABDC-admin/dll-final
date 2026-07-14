const Database = require('better-sqlite3');
const db = new Database('./dev.db', { verbose: console.log });

try {
  // Add new columns if they don't exist
  // We can just execute ALTER TABLE. SQLite doesn't support IF NOT EXISTS on ALTER TABLE ADD COLUMN
  // So we catch the error if it already exists.
  
  const columnsToAdd = [
    "daysOfWeek TEXT DEFAULT 'M,W,F'",
    "startTime TEXT DEFAULT '08:00'",
    "endTime TEXT DEFAULT '09:00'"
  ];

  for (const col of columnsToAdd) {
    try {
      db.exec(`ALTER TABLE SubjectAssignment ADD COLUMN ${col}`);
    } catch (e) {
      if (!e.message.includes("duplicate column name")) {
        throw e;
      }
    }
  }
  
  console.log("Migration successful.");
} catch (e) {
  console.error(e);
}
db.close();
