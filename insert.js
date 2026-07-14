const Database = require('better-sqlite3');
const db = new Database('./dev.db', { verbose: console.log });

try {
  const pId = '11111111-1111-1111-1111-111111111111';
  const tId = '22222222-2222-2222-2222-222222222222';
  
  db.exec(`
    INSERT OR IGNORE INTO User (id, name, email, password, role) 
    VALUES ('${pId}', 'Principal Admin', 'acad@mabdc.org', 'Denskie123', 'PRINCIPAL');
  `);
  
  db.exec(`
    INSERT OR IGNORE INTO User (id, name, email, password, role, subject, grade) 
    VALUES ('${tId}', 'Maria Santos', 'teacher@mabdc.org', 'Denskie123', 'TEACHER', 'Science', 'Grade 7');
  `);

  console.log('Seeded successfully!');
} catch (e) {
  console.error(e);
}
db.close();
