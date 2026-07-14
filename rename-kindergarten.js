const Database = require('better-sqlite3');
const db = new Database('./dev.db');

try {
  const result = db.prepare(`UPDATE GradeSection SET gradeLevel = 'Kindergarten 2' WHERE gradeLevel = 'Kindergarten'`).run();
  console.log(`Updated ${result.changes} rows in GradeSection.`);
} catch (e) {
  console.error(e);
}
db.close();
