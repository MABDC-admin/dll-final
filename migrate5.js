const Database = require('better-sqlite3');
const db = new Database('./dev.db', { verbose: console.log });

try {
  // Add remarks column if it doesn't exist
  // Using a try-catch for the specific ALTER TABLE since better-sqlite3 throws if column exists
  try {
    db.exec(`ALTER TABLE Attendance ADD COLUMN remarks TEXT;`);
    console.log("Migration successful: Added remarks column.");
  } catch (err) {
    if (err.message.includes("duplicate column name")) {
      console.log("Remarks column already exists.");
    } else {
      throw err;
    }
  }
} catch (e) {
  console.error("Migration failed:", e);
}
db.close();
