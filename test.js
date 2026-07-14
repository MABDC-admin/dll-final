const db = require('better-sqlite3')('./dev.db');
const students = db.prepare(`
    SELECT s.*, g.gradeLevel, g.section 
    FROM Student s
    JOIN GradeSection g ON s.gradeSectionId = g.id
    ORDER BY g.gradeLevel ASC, s.name ASC
  `).all();
console.log(students);
