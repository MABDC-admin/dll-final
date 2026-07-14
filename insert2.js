const Database = require('better-sqlite3');
const db = new Database('./dev.db', { verbose: console.log });

try {
  const insert = db.prepare('INSERT INTO User (id, name, email, password, role, subject, grade, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
  
  const now = new Date().toISOString();
  insert.run('p1', 'Principal Admin', 'acad@mabdc.org', 'Denskie123', 'PRINCIPAL', null, null, now);
  insert.run('t1', 'Maria Santos', 'teacher@mabdc.org', 'Denskie123', 'TEACHER', 'Science', 'Grade 7', now);
  
  console.log('Seeded successfully!');
  console.log(db.prepare('SELECT * FROM User').all());
} catch (e) {
  console.error(e);
}
db.close();
